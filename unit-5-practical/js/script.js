const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    formStatus.textContent = `Thanks, ${name || "there"}! Your message has been noted.`;
    contactForm.reset();
  });
}
