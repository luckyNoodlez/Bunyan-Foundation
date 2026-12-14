const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

// Read a field's value without extra spaces
const getValue = (id) => document.getElementById(id).value.trim();

// Show a red (error) or green (success) message under the form
const showMessage = (text, type) => {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
};

// Valid if there is an @ (not first) and a dot after it
const isValidEmail = (email) => {
  const at = email.indexOf("@");
  return at > 0 && email.lastIndexOf(".") > at;
};

// Only the contact page has the form, so ?. skips the other pages
form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = getValue("name");
  const email = getValue("email");
  const subject = getValue("subject");
  const message = getValue("message");

  if (!name || !email || !subject || !message) {
    return showMessage("Please fill in all four fields.", "error");
  }
  if (!isValidEmail(email)) {
    return showMessage("Please enter a valid email, like name@example.com.", "error");
  }

  showMessage(`Thank you, ${name}. Your message is ready to send.`, "success");
  form.reset();
});
