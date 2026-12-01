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


const footer = `<footer class="equilune-footer"><div>✧</div><div class="brand">EQUILUNE</div>
<div translate="no" style="font-family:Georgia,serif;font-size:13px;color:#68748a;letter-spacing:0;line-height:1.6;margin:4px 0 12px;">
<div>/e.kʁi.lyn/</div>
<div>/ˈiː.kwəl.luːn/</div></div>
<div>Two Ideas. One Calendar.</div></footer>`;

  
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
  const footer = document.querySelector('.equilune-footer');
  if (!footer || footer.querySelector('.ai-note')) return;

  footer.insertAdjacentHTML('afterbegin', `
    <details class="ai-note" style="
      max-width:640px;
      margin:0 auto 30px;
      color:#68748a;
      font-size:13px;
      line-height:1.8;
    ">
      <summary style="cursor:pointer;">
        A Small Note
      </summary>
      <div style="text-align:left;padding:12px 8px;">
        <p>I have made extensive use of AI to help build this website, supplement my knowledge in specialist areas, and express my ideas in a language other than my native language.</p>
        <p>If you notice any inaccuracies or awkward expressions, please let me know in the comments section of <a href="10join.html" style="color:#365a8c;">10 JOIN THE CONVERSATION</a>.</p>
        <p>Thank you!</p>
      </div>
    </details>
  `);
})();
