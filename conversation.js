"use strict";

const timeline = document.getElementById('timeline');
const form = document.getElementById('comment-form');
const input = document.getElementById('comment');
const counter = document.getElementById('counter');
const button = form.querySelector('button[type="submit"]');
const status = document.getElementById('post-status');
const widget = form.querySelector('.cf-turnstile');

const testMode = new URLSearchParams(
  window.location.search
).get('test') === '1';

let busy = false;
let testKey = '';

function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

if (testMode) {
  const panel = document.createElement('div');
  panel.style.margin = '16px 0';

  const label = element(
    'label', '', 'Administrator test key'
  );

  label.htmlFor = 'posting-test-key';

  const keyInput = document.createElement('input');
  keyInput.type = 'password';
  keyInput.id = 'posting-test-key';
  keyInput.autocomplete = 'off';
  keyInput.maxLength = 512;
  keyInput.style.width = '100%';
  keyInput.style.boxSizing = 'border-box';
  keyInput.style.padding = '10px';
  keyInput.style.marginTop = '8px';

  keyInput.addEventListener('input', () => {
    testKey = keyInput.value;
    refresh();
  });

  panel.append(
    label,
    keyInput,
    element(
      'p',
      'preview-note',
      'Administrator testing mode'
    )
  );

  form.prepend(panel);
}

async function loadComments() {
  timeline.textContent = 'Loading comments...';

  try {
    const response = await fetch('/api/comments', {
      cache: 'no-store'
    });

    if (!response.ok) throw new Error();

    const comments = await response.json();

    if (!Array.isArray(comments)) throw new Error();

    const ordered = [...comments].sort(
      (a, b) => b.id - a.id
    );

    const reference = [
      ...(ordered[0]?.body || '').matchAll(/#(\d+)\b/g)
    ]
      .map(m => Number(m[1]))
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

    timeline.textContent = '';

    if (!ordered.length) {
      timeline.append(element(
        'p', 'preview-note', 'No comments yet.'
      ));
    }

    for (const c of ordered) {
      const bubble = element('article', 'speech', '');
      const meta = element('div', 'comment-meta', '');

      meta.append(element(
        'span',
        'comment-number',
        `#${String(c.id).padStart(3, '0')}`
      ));

      if (c.id === reference) {
        meta.append(element(
          'span', '', 'Referenced above'
        ));
      }

      const date = new Date(
        c.created_at.replace(' ', 'T') + 'Z'
      );

      bubble.append(
        meta,
        element('p', 'comment-body', c.body),
        element(
          'div',
          'comment-meta',
          date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC'
          })
        )
      );

      timeline.append(bubble);
    }

  } catch {
    timeline.textContent =
      'Unable to load comments. Please try again later.';
  }
}

function token() {
  return form.querySelector(
    '[name="cf-turnstile-response"]'
  )?.value || '';
}

function refresh() {
  counter.textContent =
    `${input.value.length} / 1000`;

  button.disabled =
    busy ||
    !input.value.trim() ||
    input.value.length > 1000 ||
    !token() ||
    (testMode && !testKey);
}

input.addEventListener('input', refresh);

setInterval(refresh, 500);

form.addEventListener('submit', async event => {
  event.preventDefault();

  if (
    busy ||
    !input.value.trim() ||
    !token() ||
    input.value.length > 1000 ||
    (testMode && !testKey)
  ) return;

  busy = true;
  refresh();
  input.readOnly = true;

  status.textContent = 'Submitting...';

  const headers = {
    'Content-Type': 'application/json'
  };

  if (testMode) {
    headers['X-Posting-Test-Key'] = testKey;
  }

  try {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        body: input.value,
        token: token()
      })
    });

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      status.textContent =
        typeof result.error === 'string'
          ? result.error
          : 'Unable to post comment.';
      return;
    }

    input.value = '';

    status.textContent =
      'Thank you. Your comment has been posted.';

    await loadComments();

  } catch {
    status.textContent =
      'Unable to confirm submission. Please check the conversation before retrying.';

  } finally {
    try {
      window.turnstile?.reset(widget);
    } catch {}

    busy = false;
    input.readOnly = false;
    refresh();
  }
});

refresh();
loadComments();
