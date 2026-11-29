export async function onRequestGet(context) {
  try {
    const { results } = await context.env.DB.prepare(
      `SELECT id, body, created_at
       FROM comments
       WHERE visible = 1
       ORDER BY id DESC
       LIMIT 100`
    ).all();

    return Response.json(results, {
      headers: {
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return Response.json(
      { error: "Unable to load comments." },
      { status: 500 }
    );
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (env.POSTING_ENABLED !== "true") {
    return Response.json(
      { error: "Public posting is not yet open." },
      { status: 403 }
    );
  }

  return Response.json(
    { error: "Posting is under development." },
    { status: 503 }
  );
}
