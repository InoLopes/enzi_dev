const TYPEWRITER_WORDS = ["Web Apps", "Scalable Systems", "Digital Solutions"];
const TYPE_SPEED = 80;
const ERASE_SPEED = 50;
const WORD_DELAY = 1400;

function initTypewriter() {
  const textEl = document.querySelector(".typewriter-text");
  if (!textEl) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const currentWord = TYPEWRITER_WORDS[wordIndex];

    if (isDeleting) {
      charIndex = Math.max(charIndex - 1, 0);
    } else {
      charIndex = Math.min(charIndex + 1, currentWord.length);
    }

    textEl.textContent = currentWord.substring(0, charIndex);

    let timeout = isDeleting ? ERASE_SPEED : TYPE_SPEED;

    if (!isDeleting && charIndex === currentWord.length) {
      timeout = WORD_DELAY;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % TYPEWRITER_WORDS.length;
      timeout = TYPE_SPEED;
    }

    setTimeout(tick, timeout);
  };

  tick();
}

function initPortfolioFilters() {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const items = Array.from(document.querySelectorAll(".portfolio-item"));
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      items.forEach((item) => {
        const category = item.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        item.classList.toggle("hide", !shouldShow);
      });
    });
  });
}

function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window) || !revealEls.length) {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealEls.forEach((el, index) => {
    observer.observe(el);
    // Stagger via transition-delay inline
    el.style.transitionDelay = `${index * 60}ms`;
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const toast = document.getElementById("toast");
  if (!form || !toast) return;

  const getErrorEl = (fieldName) =>
    form.querySelector(`.field-error[data-error-for="${fieldName}"]`);

  const validators = {
    name: (value) => {
      if (!value.trim()) return "Please tell us who we’re speaking with.";
      return "";
    },
    email: (value) => {
      if (!value.trim()) return "An email lets us actually reply.";
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(value)) return "That doesn’t look like a valid email.";
      return "";
    },
    project: (value) => {
      if (!value.trim()) return "Share a sentence or two about your project.";
      return "";
    },
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let hasError = false;

    Object.keys(validators).forEach((fieldName) => {
      const field = form.elements[fieldName];
      const errorEl = getErrorEl(fieldName);
      if (!field || !errorEl) return;

      const error = validators[fieldName](field.value);
      errorEl.textContent = error;
      if (error) hasError = true;
    });

    if (hasError) return;

    form.reset();
    const underlineEls = form.querySelectorAll(".input-underline::after");
    // CSS pseudo-elements cannot be accessed directly, so nothing to clear here.

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3600);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTypewriter();
  initPortfolioFilters();
  initScrollReveal();
  initContactForm();
});

