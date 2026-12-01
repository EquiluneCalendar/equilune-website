"use strict";

(() => {
  const pages = [
    ["index.html", "00 HOME", "The Equilune Calendar"],
    ["01what.html", "01 WHAT?", "The Calendar & Theme Weeks"],
    ["02why.html", "02 WHY?", "Why Change the Calendar Now?"],
    ["03the-idea.html", "03 THE IDEA", "Social Defragmentation"],
    ["04benefits.html", "04 BENEFITS", "What Could Improve?"],
    ["05modules.html", "05 THE MODULES", "Ideas Beyond the Calendar"],
    ["06change.html", "06 A DIFFERENT KIND OF CHANGE", "Re-editing, Not Revolution"],
    ["07questions.html", "07 OPEN QUESTIONS", "Challenges to Solve"],
    ["08how.html", "08 HOW?", "The Road to 2035"],
    ["09qa.html", "09 Q&A", "Practical Questions & Answers"],
    ["10join.html", "10 JOIN THE CONVERSATION", "Share Your Thoughts"],
    ["11responses.html", "11 RESPONSES", "Answers to Your Comments"],
    ["12next.html", "12 NEXT", "Beyond These Eleven Pages"]
  ];

  const specialPages = [
    ["", "Employee Simulator"],
    ["", "Manager Simulator"],
    ["", "New Employment Models"],
    ["", "EQUILUNE Calendar & Watch"]
  ];

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  function createLogo() {
    const logo = document.createElement("a");
    logo.href = "index.html";
    logo.className = "site-logo";
    logo.textContent = "EQUILUNE";
    return logo;
  }

  function createNav(label) {
    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", label);

    pages.forEach(([href, title, subtitle]) => {
      const link = document.createElement("a");
      link.href = href;

      if (href === currentPage) {
        link.setAttribute("aria-current", "page");
      }

      const titleSpan = document.createElement("span");
      titleSpan.className = "nav-title";
      titleSpan.textContent = title;

      const subtitleSpan = document.createElement("span");
      subtitleSpan.className = "nav-subtitle";
      subtitleSpan.textContent = subtitle;

      link.append(titleSpan, subtitleSpan);
      nav.append(link);
    });

    const separator = document.createElement("hr");
    separator.style.cssText =
      "border:0;border-top:1px solid #d5d9df;margin:16px 0;";
    nav.append(separator);

    specialPages.forEach(([href, title]) => {
      const item = document.createElement(href ? "a" : "div");

      if (href) {
        item.href = href;
        if (href === currentPage) {
          item.setAttribute("aria-current", "page");
        }
      } else {
        item.style.cssText = "padding:8px 0;";
      }

      const titleSpan = document.createElement("span");
      titleSpan.className = "nav-title";
      titleSpan.textContent = "✧ " + title;

      item.append(titleSpan);
      nav.append(item);
    });

    return nav;
  }

  function initializeNavigation() {
    const sidebar = document.getElementById("shared-sidebar");
    const header = document.getElementById("shared-mobile-header");

    if (sidebar) {
      sidebar.replaceChildren(
        createLogo(),
        createNav("Main navigation")
      );
    }

    if (header) {
      const menu = document.createElement("details");
      menu.className = "mobile-menu";

      const summary = document.createElement("summary");
      summary.setAttribute("aria-label", "Open navigation menu");
      summary.textContent = "☰";

      menu.append(summary, createNav("Mobile navigation"));
      header.replaceChildren(createLogo(), menu);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeNavigation
    );
  } else {
    initializeNavigation();
  }
})();
