const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = document.getElementById("submit-button");
    const formNote = document.getElementById("form-note");

    submitButton.disabled = true;
    submitButton.innerHTML = "Sending...";

    try {
      const response = await fetch(
        "https://formspree.io/f/xrpkgnyy",
        {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (response.ok) {
        formNote.textContent =
          "Thank you! Your inquiry has been sent successfully.";

        formNote.style.color = "#b7ff35";
        contactForm.reset();
      } else {
        formNote.textContent =
          "Something went wrong. Please try again.";

        formNote.style.color = "#ff7777";
      }
    } catch (error) {
      formNote.textContent =
        "Unable to send your inquiry. Please check your connection.";

      formNote.style.color = "#ff7777";
    }

    submitButton.disabled = false;
    submitButton.innerHTML = 'Send inquiry <span>↗︎</span>';
  });
}
