// Copernicus Beer — small progressive enhancements. The site works without JS;
// this adds the menu toggle, the "keep me posted" popup, the photo lightbox
// and mailto-based form submission.

const FORM_TO = "info@copernicusbeer.xyz";

// Menu toggle
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = !open;
  };
  toggle.addEventListener("click", () => setOpen(nav.hidden));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!nav.hidden && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
}

// QR pages: slide the label behind the bottle's label window while scrolling
const bottle = document.querySelector("[data-moving-label]");
if (bottle && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const LABEL_RATIO = 2100 / 830; // width / height of the label image
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = bottle.getBoundingClientRect();
    const travel = r.height * LABEL_RATIO - r.width;
    const progress = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    bottle.style.setProperty("--label-x", `${(-progress * travel).toFixed(1)}px`);
  };
  addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  addEventListener("resize", update);
  update();
}

// Dialogs: open via [data-open-dialog="id"], close via [data-close-dialog] or backdrop click
document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open-dialog]");
  if (opener) {
    document.getElementById(opener.dataset.openDialog)?.showModal();
    return;
  }
  const closer = e.target.closest("[data-close-dialog]");
  if (closer) {
    closer.closest("dialog")?.close();
    return;
  }
  if (e.target instanceof HTMLDialogElement) e.target.close();
});

// Lightbox for photo galleries
const galleryLinks = document.querySelectorAll("a[data-lightbox]");
if (galleryLinks.length) {
  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Photo");
  box.innerHTML = '<button type="button" class="popup-close" data-close-dialog aria-label="Close">&times;</button><img alt="">';
  document.body.append(box);
  const img = box.querySelector("img");
  galleryLinks.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      img.src = a.href;
      img.alt = a.querySelector("img")?.alt || "";
      box.showModal();
    });
  });
}

// Forms: validate, then open the visitor's mail client with the filled-in fields.
document.querySelectorAll("form.form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = form.querySelector(".form-status");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const lines = [];
    for (const [name, value] of new FormData(form)) {
      if (String(value).trim()) lines.push(`${name}: ${value}`);
    }
    const subject = `${form.dataset.subject || "Website form"} – copernicusbeer.xyz`;
    const body = `${lines.join("\n")}\n\nSent from ${location.href}`;
    window.location.href = `mailto:${FORM_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (status) {
      status.hidden = false;
      status.innerHTML = `Your email app should open with your message. Nothing happened? Mail us at <a href="mailto:${FORM_TO}">${FORM_TO}</a>.`;
    }
  });
});
