function reply(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, body, created_at
       FROM comments
       WHERE visible = 1
       ORDER BY id DESC
       LIMIT 100`
    ).all();

    return reply(results);
  } catch {
    return reply(
      { error: "Unable to load comments." }, 500
    );
  }
}

async function hashIP(ip, secret) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC", key, encoder.encode(ip)
  );

  return Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyTestKey(request, env) {
  const expected = env.POSTING_TEST_SECRET;
  const supplied = request.headers.get(
    "X-Posting-Test-Key"
  );

  if (!expected || expected.length < 32 ||
      !supplied || supplied.length > 512) {
    return false;
  }

  const encoder = new TextEncoder();

  const a = new Uint8Array(
    await crypto.subtle.digest(
      "SHA-256", encoder.encode(expected)
    )
  );

  const b = new Uint8Array(
    await crypto.subtle.digest(
      "SHA-256", encoder.encode(supplied)
    )
  );

  let difference = 0;

  for (let i = 0; i < a.length; i++) {
    difference |= a[i] ^ b[i];
  }

  return difference === 0;
}

export async function onRequestPost({ request, env }) {
  if (
    request.headers.get("Origin") !==
    "https://equilune-website.pages.dev"
  ) {
    return reply({
      error: "Invalid request origin."
    }, 403);
  }

  if (env.POSTING_ENABLED !== "true") {
    const allowed = await verifyTestKey(request, env);

    if (!allowed) {
      return reply({
        error: "Public posting is not yet open."
      }, 403);
    }
  }

  return saveComment(request, env);
}

async function saveComment(request, env) {
  try {
    if (!env.IP_HASH_SECRET ||
        env.IP_HASH_SECRET.length < 32 ||
        !env.TURNSTILE_SECRET) {
      return reply({
        error: "Service unavailable."
      }, 503);
    }

    const ip = request.headers.get("CF-Connecting-IP");

    if (!ip) {
      return reply({
        error: "Unable to verify request."
      }, 403);
    }

    if (!request.headers.get("Content-Type")
      ?.includes("application/json")) {
      return reply({
        error: "Invalid request format."
      }, 415);
    }

    const reader = request.body?.getReader();

    if (!reader) {
      return reply({
        error: "Empty request."
      }, 400);
    }

    const decoder = new TextDecoder();
    let raw = "";
    let size = 0;

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > 16000) {
        await reader.cancel();

        return reply({
          error: "Request too large."
        }, 413);
      }

      raw += decoder.decode(value, { stream: true });
    }

    raw += decoder.decode();

    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      return reply({
        error: "Invalid request."
      }, 400);
    }

    const body = typeof data?.body === "string"
      ? data.body.trim()
      : "";

    if (!body || Array.from(body).length > 1000) {
      return reply({
        error: "Please enter 1 to 1000 characters."
      }, 400);
    }

    const token = data?.token;

    if (typeof token !== "string" ||
        !token || token.length > 2048) {
      return reply({
        error: "Security verification required."
      }, 403);
    }

    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: ip
        })
      }
    );

    const check = await verification.json();

    if (!verification.ok ||
        check.success !== true ||
        check.hostname !== "equilune-website.pages.dev" ||
        check.action !== "comment") {
      return reply({
        error: "Security verification failed."
      }, 403);
    }

    const normalized = body.normalize("NFKC")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .toLowerCase();

    const blockedPattern =
      /https?:|www\.|:\/\/|[\p{L}\p{N}-]+\.[a-z]{2,}\b|<[^>]*>|```|javascript:|data:|<\?|\bfunction\s*\(|\bselect\s+.+\s+from\b/iu;

    if (blockedPattern.test(normalized)) {
      return reply({
        error: "Links and code are not permitted."
      }, 400);
    }

    const { results: banned } = await env.DB.prepare(
      "SELECT word FROM banned_words"
    ).all();

    const forbidden = banned.some(row => {
      const word = row.word.normalize("NFKC")
        .trim().toLowerCase();

      return word && normalized.includes(word);
    });

    if (forbidden) {
      return reply({
        error: "Please revise your comment."
      }, 400);
    }

    const ipHash = await hashIP(
      ip, env.IP_HASH_SECRET
    );

    const now = Math.floor(Date.now() / 1000);

    const results = await env.DB.batch([
      env.DB.prepare(
        "DELETE FROM rate_limits WHERE posted_at <= ?"
      ).bind(now - 86400),

      env.DB.prepare(
        `INSERT INTO rate_limits (ip_hash, posted_at)
         VALUES (?, ?)`
      ).bind(ipHash, now),

      env.DB.prepare(
        `INSERT INTO comments (body, visible)
         VALUES (?, 1)`
      ).bind(body)
    ]);

    return reply({
      success: true,
      id: results[2].meta.last_row_id
    }, 201);

  } catch (error) {
    if (String(error).includes("RATE_LIMIT_EXCEEDED")) {
      return reply({
        error: "You may post twice within 24 hours."
      }, 429);
    }

    return reply({
      error: "Unable to save comment."
    }, 500);
  }
}
