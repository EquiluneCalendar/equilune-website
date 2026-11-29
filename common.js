// Shared EQUILUNE header and footer. Load with defer.
(() => {
 const header = "<header class=\"equilune-header\"><a class=\"brand\" href=\"index.html\">EQUILUNE</a><nav aria-label=\"Main navigation\"><a href=\"index.html\">Home</a><a href=\"01what.html\">What</a><a href=\"02why.html\">Why</a><a href=\"03the-idea.html\">The Idea</a><a href=\"04benefits.html\">Benefits</a><a href=\"05modules.html\">Modules</a><a href=\"06change.html\">Change</a><a href=\"07questions.html\">Questions</a><a href=\"08how.html\">How</a><a href=\"09qa.html\">Q&A</a><a href=\"10join.html\">Join</a></nav></header>";
 const footer = "<footer class=\"equilune-footer\"><div>\u2727</div><div class=\"brand\">EQUILUNE</div><div>Two Ideas. One Calendar.</div></footer>";
 const h = document.querySelector('[data-equilune-header]');
 const f = document.querySelector('[data-equilune-footer]');
 if(h) { h.outerHTML = header; }
 if(f) { f.outerHTML = footer; }
 const page = location.pathname.split('/').pop() || 'index.html';
 document.querySelectorAll('.equilune-header nav a').forEach(a => { if(a.getAttribute('href') === page) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
})();
