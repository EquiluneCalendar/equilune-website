(() => {
  const pages = [
    ["index.html", "Home", "00 HOME", "The Equilune Calendar"],
    ["01what.html", "What", "01 WHAT?", "The Calendar & Theme Weeks"],
    ["02why.html", "Why", "02 WHY?", "Why Change the Calendar Now?"],
    ["03the-idea.html", "The Idea", "03 THE IDEA", "Social Defragmentation"],
    ["04benefits.html", "Benefits", "04 BENEFITS", "What Could Improve?"],
    ["05modules.html", "Modules", "05 THE MODULES", "What else becomes possible?"],
    ["06change.html", "Change", "06 A DIFFERENT KIND OF CHANGE", "Re-editing, Not Revolution"],
    ["07questions.html", "Questions", "07 OPEN QUESTIONS", "Challenges to Solve"],
    ["08how.html", "How", "08 HOW?", "The Road to 2035"],
    ["09qa.html", "Q&A", "09 Q&A", "Practical Questions & Answers"],
    ["10join.html", "Join", "10 JOIN THE CONVERSATION", "Share Your Thoughts"],
    ["11responses.html", "Responses", "11 RESPONSES", "Answers to Your Comments"],
    ["12next.html", "Next", "12 NEXT", "Beyond These Eleven Pages"]
  ];

  const specialPages = [
    ["", "Employee Simulator"],
    ["", "Manager Simulator"],
    ["", "New Employment Models"],
    ["", "EQUILUNE Calendar & Watch"]
  ];

  const desktop = pages.map(p =>
    `<a href="${p[0]}">${p[1]}</a>`
  ).join("");

  const mobile = pages.map(p =>
    `<a href="${p[0]}">
      <span class="nav-title">${p[2]}</span>
      <span class="nav-subtitle">${p[3]}</span>
    </a>`
  ).join("");

  const special = specialPages.map(p =>
    p[0]
      ? `<a href="${p[0]}">
          <span class="nav-title">✧ ${p[1]}</span>
        </a>`
      : `<div style="padding:10px 0;color:#172646;">
          <span class="nav-title">✧ ${p[1]}</span>
        </div>`
  ).join("");

  const header = `
    <header class="equilune-header">
      <a class="brand" href="index.html">EQUILUNE</a>
      <nav class="desktop-navigation" aria-label="Main navigation">
        ${desktop}
      </nav>
      <details class="shared-mobile-menu">
        <summary aria-label="Navigation menu">☰</summary>
        <nav aria-label="Mobile navigation">
          ${mobile}
          <hr style="border:0;border-top:1px solid #d5d9df;margin:16px 0;">
          ${special}
        </nav>
      </details>
    </header>`;

  const footer = `
    <footer class="equilune-footer">

      <div class="brand">EQUILUNE</div>

      <div translate="no" style="
        font-family:Georgia,serif;
        font-size:13px;
        color:#68748a;
        letter-spacing:0;
        line-height:1.6;
        margin:4px 0 12px;
      ">
        <div>/e.kʁi.lyn/</div>
        <div>/ˈiː.kwəl.luːn/</div>
      </div>

      <div>Two Ideas. One Calendar.</div>

      <div style="
        margin-top:30px;
        text-align:center;
        font-family:Georgia,serif;
        font-size:13px;
        color:#808897;
        letter-spacing:0;
        line-height:1.8;
      ">

        <a href="https://github.com/EquiluneCalendar"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="EquiluneCalendar on GitHub"
           translate="no"
           style="
             display:inline-flex;
             align-items:center;
             justify-content:center;
             gap:6px;
             font-size:13px;
             color:#808897;
             text-decoration:none;
             letter-spacing:0;
           ">

          <svg xmlns="http://www.w3.org/2000/svg"
               width="13"
               height="13"
               viewBox="0 0 16 16"
               fill="currentColor"
               aria-hidden="true"
               style="flex-shrink:0;">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
          </svg>

          <span>EquiluneCalendar</span>

        </a>

        <details class="ai-note" style="
          max-width:640px;
          margin:8px auto 0;
          color:#808897;
          font-size:13px;
          line-height:1.8;
          letter-spacing:0;
        ">

          <summary style="
            cursor:pointer;
            font-size:13px;
            color:#808897;
          ">
            A Small Note
          </summary>

          <div style="
            text-align:left;
            padding:12px 8px;
            color:#68748a;
          ">
            <p>I have made extensive use of AI to help build this website, supplement my knowledge in specialist areas, and express my ideas in a language other than my native language.</p>

            <p>If you notice any inaccuracies or awkward expressions, please let me know in the comments section of <a href="10join.html" style="color:#365a8c;">10 JOIN THE CONVERSATION</a>.</p>

            <p>Thank you!</p>
          </div>

        </details>

      </div>

    </footer>`;

  const h = document.querySelector("[data-equilune-header]");
  const f = document.querySelector("[data-equilune-footer]");

  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  const page = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".equilune-header nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === page || href.replace(/\.html$/, "") === page) {
      a.setAttribute("aria-current", "page");
    }
  });
})();

(() => {
  const header = document.querySelector('.equilune-header');
  const footer = document.querySelector('.equilune-footer');

  if (!header || !footer) return;
  if (footer.querySelector('.back-to-top')) return;

  if (!header.id) header.id = 'page-top';

  const link = document.createElement('a');

  link.className = 'back-to-top';
  link.href = '#' + header.id;
  link.textContent = 'Back to top ↑';

  link.style.cssText = `
    display:block;
    text-align:right;
    font-family:Georgia,serif;
    font-size:12px;
    font-weight:normal;
    color:#808897;
    text-decoration:none;
    letter-spacing:0;
    margin:0 0 24px;
  `;

  link.addEventListener('click', (event) => {
    event.preventDefault();
    header.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'instant' : 'smooth',
      block:'start'
    });
  });

  footer.prepend(link);
})();

/* Optional sharing panel, separate from the existing footer. */
(() => {
  const footer = document.querySelector('.equilune-footer');
  if (!footer || document.querySelector('.equilune-share')) return;

  const canonical = document.querySelector('link[rel="canonical"]');
  const url = canonical ? canonical.href : location.origin + location.pathname;
  const title = document.querySelector('meta[property="og:title"]')?.content || document.title;

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const destinations = [
    ['X', `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['Reddit', `https://www.reddit.com/submit?url=${u}&title=${t}`],
    ['Bluesky', `https://bsky.app/intent/compose?text=${encodeURIComponent(title + '\n' + url)}`],
    ['Hacker News', `https://news.ycombinator.com/submitlink?u=${u}&t=${t}`],
    ['Hatena', `https://b.hatena.ne.jp/entry/panel/?url=${u}&btitle=${t}`]
  ];

  const panel = document.createElement('details');
  panel.className = 'equilune-share';

  panel.innerHTML = `<summary><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg><span>Share this idea</span><span class="share-chevron" aria-hidden="true"></span></summary><div class="share-options"></div><div class="share-actions"></div><div class="share-status" role="status" aria-live="polite"></div>`;

  const options = panel.querySelector('.share-options');
  const actions = panel.querySelector('.share-actions');
  const status = panel.querySelector('.share-status');

  destinations.forEach(([name, href]) => {
    const a = document.createElement('a');
    a.textContent = name;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    options.append(a);
  });

  const button = (label, handler) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', handler);
    actions.append(b);
  };

  button('Copy link', async () => {
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied.';
    } catch {
      const field = document.createElement('input');
      field.type = 'text';
      field.readOnly = true;
      field.value = url;
      field.setAttribute('aria-label', 'Page URL');
      status.replaceChildren(field);
      field.focus();
      field.select();
      field.setSelectionRange(0, url.length);
    }
  });

  if (typeof navigator.share === 'function') {
    button('More…', async () => {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (error.name !== 'AbortError') {
          status.textContent = 'Sharing unavailable. Please use Copy link.';
        }
      }
    });
  }

  footer.before(panel);
})();
