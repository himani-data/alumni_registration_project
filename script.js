/* -------------------- Alumni registration form logic -------------------- */
const form = document.querySelector("#alumniForm");
const feedback = document.querySelector("#feedback");
const charCount = document.querySelector("#charCount");
const formMessage = document.querySelector("#formMessage");
const currentYear = new Date().getFullYear();
const passingYear = document.querySelector("#passingYear");
const dateOfBirth = document.querySelector("#dob");

const errorFields = [
  "fullName",
  "email",
  "phone",
  "dob",
  "passingYear",
  "course",
  "designation",
  "organization",
  "location",
  "feedback"
];

/* Populate the passing-year dropdown without allowing a future year. */
for (let year = currentYear; year >= 1950; year -= 1) {
  const option = document.createElement("option");
  option.value = String(year);
  option.textContent = String(year);
  passingYear.append(option);
}

/* The date picker also prevents selection of a future date. */
dateOfBirth.max = new Date().toISOString().split("T")[0];

/* Update the live feedback counter whenever text changes. */
function updateCharacterCount() {
  const count = feedback.value.length;
  charCount.textContent = `${count} / 300`;
}

feedback.addEventListener("input", updateCharacterCount);

/* Display or clear a field-specific validation message. */
function setError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const error = document.getElementById(`${fieldName}Error`);

  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
}

/* Validate all fields and return whether the form is ready to submit. */
function validateForm() {
  let isValid = true;
  const values = new FormData(form);

  const fullName = values.get("fullName").trim();
  const email = values.get("email").trim();
  const phone = values.get("phone").trim();
  const dob = values.get("dob");
  const course = values.get("course").trim();
  const designation = values.get("designation").trim();
  const organization = values.get("organization").trim();
  const location = values.get("location").trim();
  const feedbackText = values.get("feedback");

  const checks = {
    fullName: fullName.length >= 3 ? "" : "Enter a full name with at least 3 characters.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : "Enter a valid email address.",
    phone: /^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(phone.replace(/\s+/g, " ").trim()) ? "" : "Enter a valid 10-digit Indian mobile number.",
    dob: dob && !Number.isNaN(Date.parse(dob)) && dob <= new Date().toISOString().split("T")[0] ? "" : "Enter a valid date of birth that is not in the future.",
    passingYear: values.get("passingYear") ? "" : "Select your year of passing.",
    course: course.length >= 2 ? "" : "Enter your course or department (at least 2 characters).",
    designation: designation.length >= 2 ? "" : "Enter your current designation (at least 2 characters).",
    organization: organization.length >= 2 ? "" : "Enter your organization or company name (at least 2 characters).",
    location: location.length >= 2 ? "" : "Enter your current location (at least 2 characters).",
    feedback: feedbackText.length <= 300 ? "" : "Feedback cannot exceed 300 characters."
  };

  errorFields.forEach((fieldName) => {
    const message = checks[fieldName] || "";
    setError(fieldName, message);
    if (message) {
      isValid = false;
    }
  });

  return isValid;
}

/* Remove a field's error while the user corrects its value. */
form.addEventListener("input", (event) => {
  if (event.target.name && document.getElementById(`${event.target.name}Error`)) {
    setError(event.target.name, "");
  }
  formMessage.hidden = true;
});

/* Validate before showing the local demonstration success message. */
form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.hidden = true;

  if (!validateForm()) {
    formMessage.textContent = "Please review the highlighted fields and correct the information before submitting.";
    formMessage.className = "form-message error-summary";
    formMessage.hidden = false;
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
    return;
  }

  formMessage.textContent = "Registration details validated successfully. Thank you for joining the alumni community!";
  formMessage.className = "form-message success";
  formMessage.hidden = false;
  formMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

/* Reset the counter and all validation messages with the form. */
form.addEventListener("reset", () => {
  window.setTimeout(() => {
    errorFields.forEach((fieldName) => setError(fieldName, ""));
    updateCharacterCount();
    formMessage.hidden = true;
    formMessage.textContent = "";
  }, 0);
});

updateCharacterCount();
