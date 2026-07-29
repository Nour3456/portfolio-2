var themeBtn = document.getElementById("themeToggleBtn");
var rootElement = document.documentElement;

var savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  rootElement.classList.add("dark");
}

themeBtn.addEventListener("click", function () {
  rootElement.classList.toggle("dark");

  if (rootElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
var sections = document.querySelectorAll("main section[id], main footer[id]");

function setActiveLink() {
  var scrollPos = window.scrollY + 100;

  sections.forEach(function (section) {
    var top = section.offsetTop;
    var bottom = top + section.offsetHeight;
    var id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(function (link) {
        link.classList.remove("text-primary", "font-bold");
      });
      var activeLink = document.querySelector(
        '.nav-links a[href="#' + id + '"]',
      );
      if (activeLink) {
        activeLink.classList.add("text-primary", "font-bold");
      }
    }
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();
var scrollTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
    scrollTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollTopBtn.classList.add("opacity-0", "invisible");
    scrollTopBtn.classList.remove("opacity-100", "visible");
  }
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
var settingsToggleBtn = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");

function openSettings() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggleBtn.setAttribute("aria-expanded", "true");
}

function closeSettings() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggleBtn.setAttribute("aria-expanded", "false");
}

settingsToggleBtn.addEventListener("click", function () {
  var isOpen = settingsSidebar.getAttribute("aria-hidden") === "false";
  if (isOpen) {
    closeSettings();
  } else {
    openSettings();
  }
});

closeSettingsBtn.addEventListener("click", closeSettings);
document.addEventListener("click", function (e) {
  var clickedInsideSidebar = settingsSidebar.contains(e.target);
  var clickedToggleBtn = settingsToggleBtn.contains(e.target);
  var isOpen = settingsSidebar.getAttribute("aria-hidden") === "false";

  if (isOpen && !clickedInsideSidebar && !clickedToggleBtn) {
    closeSettings();
  }
});
var fontBtns = document.querySelectorAll(".font-option");
var bodyElement = document.body;
var savedFont = localStorage.getItem("font");
if (savedFont) {
  applyFont(savedFont);
}

fontBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var font = btn.getAttribute("data-font");
    applyFont(font);
    localStorage.setItem("font", font);
  });
});

function applyFont(font) {
  bodyElement.classList.remove("font-tajawal", "font-alexandria", "font-cairo");
  bodyElement.classList.add("font-" + font);
  fontBtns.forEach(function (btn) {
    var isActive = btn.getAttribute("data-font") === font;
    btn.classList.toggle("active", isActive);
    btn.classList.toggle("border-primary", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });
}
var colorOptions = [
  {
    name: "بنفسجي",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#ec4899",
  },
  { name: "أزرق", primary: "#3b82f6", secondary: "#6366f1", accent: "#06b6d4" },
  { name: "أخضر", primary: "#10b981", secondary: "#059669", accent: "#84cc16" },
  {
    name: "برتقالي",
    primary: "#f97316",
    secondary: "#ef4444",
    accent: "#eab308",
  },
  { name: "وردي", primary: "#ec4899", secondary: "#f43f5e", accent: "#a855f7" },
  {
    name: "فيروزي",
    primary: "#06b6d4",
    secondary: "#0ea5e9",
    accent: "#10b981",
  },
  { name: "أحمر", primary: "#ef4444", secondary: "#dc2626", accent: "#f97316" },
  { name: "ذهبي", primary: "#eab308", secondary: "#f97316", accent: "#84cc16" },
];

var colorsGrid = document.getElementById("theme-colors-grid");
colorOptions.forEach(function (color, index) {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "لون " + color.name);
  btn.style.cssText =
    "width:100%; aspect-ratio:1; border-radius:0.75rem; background: linear-gradient(135deg, " +
    color.primary +
    ", " +
    color.secondary +
    "); border: 2px solid transparent; cursor: pointer; transition: transform 0.2s, border-color 0.2s;";

  btn.addEventListener("mouseenter", function () {
    btn.style.transform = "scale(1.1)";
  });
  btn.addEventListener("mouseleave", function () {
    btn.style.transform = "scale(1)";
  });

  btn.addEventListener("click", function () {
    applyThemeColors(color, index);
    localStorage.setItem("themeColorIndex", index);
  });

  colorsGrid.appendChild(btn);
});
var savedColorIndex = localStorage.getItem("themeColorIndex");
if (savedColorIndex !== null) {
  applyThemeColors(colorOptions[savedColorIndex], savedColorIndex);
}

function applyThemeColors(color, activeIndex) {
  rootElement.style.setProperty("--color-primary", color.primary);
  rootElement.style.setProperty("--color-secondary", color.secondary);
  rootElement.style.setProperty("--color-accent", color.accent);
  var allColorBtns = colorsGrid.querySelectorAll("button");
  allColorBtns.forEach(function (btn, i) {
    if (i == activeIndex) {
      btn.style.borderColor = "white";
      btn.style.transform = "scale(1.15)";
    } else {
      btn.style.borderColor = "transparent";
      btn.style.transform = "scale(1)";
    }
  });
}
var resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", function () {
  rootElement.style.setProperty("--color-primary", "#6366f1");
  rootElement.style.setProperty("--color-secondary", "#8b5cf6");
  rootElement.style.setProperty("--color-accent", "#ec4899");
  applyFont("tajawal");
  localStorage.removeItem("themeColorIndex");
  localStorage.removeItem("font");
  var allColorBtns = colorsGrid.querySelectorAll("button");
  allColorBtns.forEach(function (btn) {
    btn.style.borderColor = "transparent";
    btn.style.transform = "scale(1)";
  });
});
var filterBtns = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var filter = btn.getAttribute("data-filter");
    filterBtns.forEach(function (b) {
      b.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      b.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      b.setAttribute("aria-pressed", "false");
    });

    btn.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );
    btn.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
    btn.setAttribute("aria-pressed", "true");
    portfolioItems.forEach(function (item) {
      var category = item.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        item.style.display = "block";
        item.style.animation = "fadeIn 0.3s ease";
      } else {
        item.style.display = "none";
      }
    });
  });
});
var allCards = document.querySelectorAll(".testimonial-card");
var prevBtn = document.getElementById("prev-testimonial");
var nextBtn = document.getElementById("next-testimonial");
var dotsWrapper = document.querySelector('[role="tablist"]');

var total = allCards.length;
var visible = 3;
var positions = total - visible + 1;
var current = 0;
var wrapper = allCards[0].parentElement;
wrapper.style.display = "flex";
wrapper.style.gap = "1.5rem";
wrapper.style.alignItems = "stretch";
allCards.forEach(function (card) {
  card.style.display = "none";
  card.style.flex = "1";
});
function showFrom(index) {
  allCards.forEach(function (card) {
    card.style.display = "none";
  });

  for (var i = 0; i < visible; i++) {
    allCards[index + i].style.display = "flex";
  }
  dots.forEach(function (dot, i) {
    dot.classList.toggle("bg-accent", i === index);
    dot.classList.toggle("bg-slate-400", i !== index);
  });

  current = index;
}

dotsWrapper.innerHTML = "";
var dots = [];

for (var i = 0; i < positions; i++) {
  var dot = document.createElement("button");
  dot.type = "button";
  dot.className =
    "w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer " +
    (i === 0 ? "bg-accent" : "bg-slate-400");

  (function (index) {
    dot.addEventListener("click", function () {
      showFrom(index);
      restart();
    });
  })(i);

  dotsWrapper.appendChild(dot);
  dots.push(dot);
}
nextBtn.addEventListener("click", function () {
  showFrom(current < positions - 1 ? current + 1 : 0);
  restart();
});

prevBtn.addEventListener("click", function () {
  showFrom(current > 0 ? current - 1 : positions - 1);
  restart();
});
var timer = setInterval(function () {
  showFrom(current < positions - 1 ? current + 1 : 0);
}, 4000);

function restart() {
  clearInterval(timer);
  timer = setInterval(function () {
    showFrom(current < positions - 1 ? current + 1 : 0);
  }, 4000);
}

showFrom(0);
var customSelects = document.querySelectorAll(".custom-select");

customSelects.forEach(function (select) {
  var optionsContainer = select.nextElementSibling;
  var selectedText = select.querySelector(".selected-text");
  var chevron = select.querySelector(".fa-chevron-down");
  select.addEventListener("click", function () {
    var isOpen = !optionsContainer.classList.contains("hidden");
    closeAllSelects();

    if (!isOpen) {
      optionsContainer.classList.remove("hidden");
      chevron.style.transform = "rotate(180deg)";
      select.setAttribute("aria-expanded", "true");
    }
  });
  var options = optionsContainer.querySelectorAll(".custom-option");
  options.forEach(function (option) {
    option.addEventListener("click", function () {
      var value = option.getAttribute("data-value");
      selectedText.textContent = value;
      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      closeAllSelects();
    });
  });
});

function closeAllSelects() {
  customSelects.forEach(function (select) {
    var opts = select.nextElementSibling;
    var chevron = select.querySelector(".fa-chevron-down");

    opts.classList.add("hidden");
    if (chevron) chevron.style.transform = "rotate(0deg)";
    select.setAttribute("aria-expanded", "false");
  });
}

document.addEventListener("click", function (e) {
  var clickedOnSelect = e.target.closest(".custom-select-wrapper");
  if (!clickedOnSelect) {
    closeAllSelects();
  }
});

var contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');
var modalOverlay = document.createElement("div");
modalOverlay.id = "success-modal";
modalOverlay.style.cssText =
  "display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); backdrop-filter:blur(4px); z-index:9999; align-items:center; justify-content:center;";

var modalBox = document.createElement("div");
modalBox.style.cssText =
  "background: var(--modal-bg, #1e293b); border-radius:1.5rem; padding:2.5rem 2rem; text-align:center; max-width:420px; width:90%; box-shadow:0 25px 50px rgba(0,0,0,0.4); animation: popIn 0.3s ease;";

modalBox.innerHTML =
  '<div style="width:72px;height:72px;background:linear-gradient(135deg,#10b981,#059669);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem;">' +
  '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
  "</div>" +
  '<h3 style="font-size:1.5rem;font-weight:800;color:white;margin-bottom:0.75rem;">تم إرسال رسالتك بنجاح!</h3>' +
  '<p style="color:#94a3b8;font-size:1rem;margin-bottom:1.75rem;">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>' +
  '<button id="close-modal-btn" style="background:linear-gradient(135deg,var(--color-primary),var(--color-secondary));color:white;border:none;padding:0.75rem 2.5rem;border-radius:0.75rem;font-size:1.1rem;font-weight:700;cursor:pointer;">حسناً</button>';

modalOverlay.appendChild(modalBox);
document.body.appendChild(modalOverlay);
var modalStyle = document.createElement("style");
modalStyle.textContent =
  "@keyframes popIn { from { transform:scale(0.8); opacity:0; } to { transform:scale(1); opacity:1; } }";
document.head.appendChild(modalStyle);
function showSuccessModal() {
  modalOverlay.style.display = "flex";
  if (rootElement.classList.contains("dark")) {
    modalBox.style.background = "#1e293b";
  } else {
    modalBox.style.background = "#fff";
    modalBox.querySelector("h3").style.color = "#0f172a";
    modalBox.querySelector("p").style.color = "#64748b";
  }
}
function hideSuccessModal() {
  modalOverlay.style.display = "none";
}

document
  .getElementById("close-modal-btn")
  .addEventListener("click", hideSuccessModal);
modalOverlay.addEventListener("click", function (e) {
  if (e.target === modalOverlay) hideSuccessModal();
});
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var nameInput = document.getElementById("full-name");
    var emailInput = document.getElementById("email");
    var detailsInput = document.getElementById("project-details");
    if (
      !nameInput.value.trim() ||
      !emailInput.value.trim() ||
      !detailsInput.value.trim()
    ) {
      return;
    }
    showSuccessModal();
    contactForm.reset();
    var selectedTexts = contactForm.querySelectorAll(".selected-text");
    selectedTexts.forEach(function (text, i) {
      text.textContent = i === 0 ? "اختر نوع المشروع" : "اختر الميزانية";
      text.classList.add("text-slate-500", "dark:text-slate-400");
    });
  });
}
var allInternalLinks = document.querySelectorAll('a[href^="#"]');

allInternalLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    var targetId = link.getAttribute("href");
    if (targetId === "#") return;

    var targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    var navHeight = document.getElementById("header").offsetHeight;
    var targetTop = targetEl.offsetTop - navHeight - 10;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  });
});

var animatedEls = document.querySelectorAll(
  "section > div, .portfolio-item, .timeline-card-left, .timeline-card-right",
);
var animStyle = document.createElement("style");
animStyle.textContent =
  ".fade-hidden { opacity:0; transform:translateY(30px); transition:opacity 0.6s ease, transform 0.6s ease; } .fade-visible { opacity:1; transform:translateY(0); }";
document.head.appendChild(animStyle);

animatedEls.forEach(function (el) {
  el.classList.add("fade-hidden");
});

var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

animatedEls.forEach(function (el) {
  observer.observe(el);
});
