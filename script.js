const searchInput = document.querySelector("#destination-search");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const enquiryForm = document.querySelector("#enquiry-form");
const formFeedback = document.querySelector("#form-feedback");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.name.includes(searchTerm);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  emptyState.hidden = visibleCards > 0;
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

function showFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
}

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = enquiryForm.elements.name;
  const email = enquiryForm.elements.email;
  const destination = enquiryForm.elements.destination;
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  showFieldError(name, name.value.trim().length < 2 ? "Please enter your name (at least 2 characters)." : "");
  showFieldError(email, emailIsValid ? "" : "Please enter a valid email address.");
  showFieldError(destination, destination.value ? "" : "Please choose a destination.");

  if (name.value.trim().length < 2 || !emailIsValid || !destination.value) {
    formFeedback.textContent = "Please check the highlighted fields and try again.";
    formFeedback.classList.add("error");
    const firstInvalidField = enquiryForm.querySelector('[aria-invalid="true"]');
    firstInvalidField.focus();
    return;
  }

  formFeedback.textContent = `Thanks, ${name.value.trim()}! Your enquiry about ${destination.value} is ready. We’ll be in touch soon.`;
  formFeedback.classList.remove("error");
  enquiryForm.reset();
  [name, email, destination].forEach((field) => showFieldError(field, ""));
});

document.querySelector("#year").textContent = new Date().getFullYear();
