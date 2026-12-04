const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const confirmBox = document.querySelector("#confirmBox");

// Check one field and show its error message when needed.
function checkField(field) {
  const feedback = document.querySelector(`#${field.id}Feedback`);
  let message = "";

  if (field.type === "checkbox" && !field.checked) {
    message = "Please tick the box to agree to be contacted.";
  } else if (field.type !== "checkbox" && field.value.trim() === "") {
    message = "Please fill in this field.";
  } else if (field.validity.typeMismatch) {
    message = "Please enter a valid email address.";
  } else if (field.minLength > 0 && field.value.trim().length < field.minLength) {
    message = `Please enter at least ${field.minLength} characters.`;
  }

  const hasError = message !== "";
  field.classList.toggle("is-invalid", hasError);
  field.setAttribute("aria-invalid", String(hasError));
  feedback.textContent = message;

  return !hasError;
}

// Validate the form and show a confirmation when all fields pass.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmBox.classList.add("d-none");

  let firstInvalid = null;

  for (const field of form.querySelectorAll("[required]")) {
    if (!checkField(field) && firstInvalid === null) {
      firstInvalid = field;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your form passed validation.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// Recheck a field when the visitor corrects it.
form.addEventListener("input", (event) => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});