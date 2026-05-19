const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");

const duplicateError = document.getElementById("duplicateError");

const submitBtn = document.getElementById("submitBtn");
const userList = document.getElementById("userList");

// Store users
const users = [];

submitBtn.addEventListener("click", function () {

  // Remove old errors
  clearErrors();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();

  let isValid = true;

  // First Name Validation
  if (firstName === "") {
    firstNameError.textContent = "First name should not be empty";
    firstNameInput.classList.add("invalid");
    isValid = false;
  }

  // Last Name Validation
  if (lastName === "") {
    lastNameError.textContent = "Last name should not be empty";
    lastNameInput.classList.add("invalid");
    isValid = false;
  }

  // Stop if validation fails
  if (!isValid) {
    return;
  }

  // Check Duplicate User
  const fullName = `${firstName} ${lastName}`.toLowerCase();

  const userExists = users.some(user => user.toLowerCase() === fullName);

  if (userExists) {
    duplicateError.textContent = "User already exists";

    firstNameInput.classList.add("invalid");
    lastNameInput.classList.add("invalid");

    return;
  }

  // Add User
  users.push(fullName);

  const li = document.createElement("li");
  li.textContent = `${firstName} ${lastName}`;

  userList.appendChild(li);

  // Clear inputs
  firstNameInput.value = "";
  lastNameInput.value = "";
});

// Clear old errors
function clearErrors() {

  firstNameError.textContent = "";
  lastNameError.textContent = "";
  duplicateError.textContent = "";

  firstNameInput.classList.remove("invalid");
  lastNameInput.classList.remove("invalid");
}