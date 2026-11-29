"use strict";

function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

const timeline = document.getElementById("timeline");

async function loadComments() {
  timeline.textContent = "Loading comments...";

  try {
    const response = await fetch("/api/comments", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Unable to load comments.");
    }

    const comments = await response.json();

    if (!Array.isArray(comments)) {
      throw new Error("Invalid response.");
    }

    const ordered = [...comments].sort(
      (a, b) => b.id - a.id
    );

    const references = [
      ...(ordered[0]?.body || "").matchAll(/#(\d+)\b/g)
    ];

    const reference = references
      .map(match => Number(match[1]))
      .find(id => ordered.some(
        (c, i) => i > 0 && c.id === id
      ));

    const position = ordered.findIndex(
      (c, i) => i > 0 && c.id === reference
    );

    if (position > 1) {
      ordered.splice(
        1, 0, ordered.splice(position, 1)[0]
      );
    }

    timeline.textContent = "";

    if (ordered.length === 0) {
      timeline.append(element(
        "p", "preview-note",
        "No comments yet."
      ));
    }

    for (const c of ordered) {
      const bubble = element("article", "speech", "");
      const meta = element("div", "comment-meta", "");

      meta.append(element(
        "span",
        "comment-number",
        `#${String(c.id).padStart(3, "0")}`
      ));

      if (c.id === reference) {
        meta.append(element(
          "span", "", "Referenced above"
        ));
      }

      const date = new Date(
        c.created_at.replace(" ", "T") + "Z"
      );

      const dateText = date.toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC"
        }
      );

      bubble.append(
        meta,
        element("p", "comment-body", c.body),
        element("div", "comment-meta", dateText)
      );

      timeline.append(bubble);
    }

  } catch (error) {
    timeline.textContent =
      "Unable to load comments. Please try again later.";
  }
}

const note = document.querySelector(
  "#timeline-title"
)?.closest("section")?.querySelector(".preview-note");

if (note) {
  note.textContent =
    "Testing phase · Public posting is not yet open.";
}

const input = document.getElementById("comment");

input.addEventListener("input", () => {
  document.getElementById("counter").textContent =
    `${input.value.length} / 1000`;
});

document.getElementById("comment-form")
  .addEventListener("submit", event => {
    event.preventDefault();
  });

loadComments();
