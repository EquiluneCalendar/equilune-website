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
    ["10join.html", "Join", "10 JOIN THE CONVERSATION", "Share Your Thoughts"]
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
        </nav>
      </details>
    </header>`;

  const footer = `
    <footer class="equilune-footer">
      <div>✧</div>
      <div class="brand">EQUILUNE</div>
      <div>Two Ideas. One Calendar.</div>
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
