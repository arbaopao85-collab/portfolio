const aboutSection = document.querySelector(".home-about-simple");

if (
  aboutSection &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  aboutSection.classList.add("has-motion");

  const aboutObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        aboutSection.classList.add("is-visible");
        aboutObserver.unobserve(aboutSection);
      }
    },
    { threshold: 0.18 }
  );

  aboutObserver.observe(aboutSection);
}

const resumeEmailLink = document.getElementById("resume-email-link");

if (resumeEmailLink) {
  resumeEmailLink.addEventListener("click", async () => {
    const email = "paoha@oregonstate.edu";

    try {
      await navigator.clipboard.writeText(email);
      resumeEmailLink.textContent = "Email copied ✓";
    } catch {
      resumeEmailLink.textContent = email;
    }
  });
}

(() => {
  const copyButtons = document.querySelectorAll("[data-copy-email]");

  if (!copyButtons.length) return;

  const toast = document.createElement("p");
  toast.className = "copy-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.setAttribute("aria-atomic", "true");
  document.body.append(toast);

  let toastTimer;

  function showCopied() {
    window.clearTimeout(toastTimer);
    toast.textContent = "Copied!";
    toast.classList.add("is-visible");

    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.textContent = "";
    }, 2200);
  }

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      return true;
    } catch {}

    const previousFocus = document.activeElement;
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.left = "-9999px";
    temporaryInput.style.top = "0";
    temporaryInput.style.opacity = "0";
    document.body.append(temporaryInput);

    let copied = false;

    try {
      temporaryInput.focus({ preventScroll: true });
      temporaryInput.select();
      temporaryInput.setSelectionRange(0, email.length);
      copied = Boolean(document.execCommand("copy"));
    } catch {} finally {
      temporaryInput.remove();

      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus({ preventScroll: true });
      }
    }

    return copied;
  }

  copyButtons.forEach(button => {
    button.addEventListener("click", async event => {
      event.preventDefault();

      const email = button.dataset.copyEmail;
      const copied = await copyEmail(email);

      if (copied) {
        showCopied();
      } else {
        window.clearTimeout(toastTimer);
        toast.classList.remove("is-visible");
        toast.textContent = "";
        window.prompt("Copy this email address:", email);
      }
    });
  });
})();
(() => {
  const contactSection = document.querySelector(".home-contact");

  if (
    !contactSection ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const contactObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          contactSection.classList.add("is-visible");
          contactObserver.unobserve(contactSection);
        }
      });
    },
    { threshold: 0.18 }
  );

  contactSection.classList.add("has-motion");
  contactObserver.observe(contactSection);
})();