const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_REGEX = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;

const isNonEmptyString = (value) => typeof value === "string" && value !== "";

const isValidName = (name) => {
  return isNonEmptyString(name);
};

const isValidEmail = (email) => {
  return isNonEmptyString(email) && EMAIL_REGEX.test(email);
};

const isValidPassword = (password) => {
  return isNonEmptyString(password) && PASSWORD_REGEX.test(password);
};

const validateUser = (user) => {
  if (!isValidName(user.name)) return "Provide a valid name.";
  if (!isValidEmail(user.email)) return "Provide a valid email address.";
  if (!isValidPassword(user.password))
    return "Password must have at least 6 characters and contain at least one number, one lowercase and one uppercase letter.";
  return null;
};

module.exports = {
  isNonEmptyString,
  isValidName,
  isValidEmail,
  isValidPassword,
  validateUser,
};
