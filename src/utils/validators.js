// import * as Yup from "yup";

// export const signupSchema = Yup.object().shape({
//   name: Yup.string().min(3).max(30).required("Name is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   password: Yup.string()
//     .min(6, "Min 6 characters")
//     .matches(/\d/, "Must contain at least one number")
//     .required("Password is required"),
//   confirmPassword: Yup.string()
//     .oneOf([Yup.ref("password")], "Passwords must match")
//     .required("Confirm your password"),
// });

// export const loginSchema = Yup.object().shape({
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   password: Yup.string().required("Password is required"),
// });

// export const habitSchema = Yup.object().shape({
//   title: Yup.string().min(2).max(50).required("Habit title is required"),
//   category: Yup.string().required("Category is required"),
//   frequency: Yup.string().oneOf(["daily", "weekly", "custom"]).required("Frequency is required"),
//   priority: Yup.string().oneOf(["high", "medium", "low"]).required("Priority is required"),
//   startDate: Yup.string().required("Start date is required"),
//   // reminderTime optional
// });

// export const profileSchema = Yup.object().shape({
//   name: Yup.string().min(3).max(30).required("Name is required"),
//   password: Yup.string()
//     .min(6, "Min 6 characters")
//     .matches(/\d/, "Must contain at least one number")
//     .required("Password is required"),
// });





import * as Yup from "yup";

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const requiredIfEmptyOriginal = (msg) =>
  Yup.string().test("required-original", msg, function () {
    const orig = this.originalValue;
    return typeof orig === "string" ? orig.length > 0 : !!orig;
  });

const noLeadingSpace = (msg) =>
  Yup.string().test("no-leading-space", msg, function () {
    const orig = this.originalValue;
    if (typeof orig !== "string") return true;
    return !orig.startsWith(" ");
  });

const noSpaceAnywhere = (msg) =>
  Yup.string().test("no-space-anywhere", msg, function () {
    const orig = this.originalValue;
    if (typeof orig !== "string") return true;
    return !/\s/.test(orig);
  });

const minTrim = (min, msg) =>
  Yup.string().test("min-trim", msg, (val) => (val || "").trim().length >= min);

const maxTrim = (max, msg) =>
  Yup.string().test("max-trim", msg, (val) => (val || "").trim().length <= max);

// ✅ Signup schema (your exact style)
export const signupSchema = Yup.object().shape({
  name: Yup.string()
    .concat(noLeadingSpace("Space not allowed at start"))
    .concat(requiredIfEmptyOriginal("Name is required"))
    .concat(minTrim(3, "Min 3 characters"))
    .concat(maxTrim(30, "Max 30 characters")),

  email: Yup.string()
    .required("Email is required")
    .matches(EMAIL_REGEX, "Enter a valid email"),

  password: Yup.string()
    .concat(noSpaceAnywhere("Space not allowed"))
    .concat(requiredIfEmptyOriginal("Password is required"))
    .min(6, "Min 6 characters")
    .test(
      "has-letter",
      "Password must contain at least 1 letter",
      (val) => /[A-Za-z]/.test((val || "").trim())
    )
    .test(
      "has-number",
      "Password must contain at least 1 number",
      (val) => /\d/.test((val || "").trim())
    ),

  confirmPassword: Yup.string()
    .concat(noSpaceAnywhere("Space not allowed"))
    .concat(requiredIfEmptyOriginal("Confirm password is required"))
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

// ✅ Login schema (your exact style)
export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is required")
    .matches(EMAIL_REGEX, "Enter a valid email"),

  password: Yup.string()
    .concat(noSpaceAnywhere("Space not allowed"))
    .concat(requiredIfEmptyOriginal("Password is required")),
});

// (Optional) Task schema (kept exactly even if unused)
export const taskSchema = Yup.object().shape({
  title: Yup.string().required("Title is required").min(3).max(60),
  description: Yup.string().max(200, "Max 200 chars").nullable(),
  dueDate: Yup.date().required("Due date is required"),
  priority: Yup.string().required("Priority is required"),
  notes: Yup.string().max(300, "Max 300 chars").nullable(),
});

// ✅ Profile edit schema (your exact style; password optional)
export const profileEditSchema = Yup.object().shape({
  name: Yup.string()
    .concat(noLeadingSpace("Space not allowed at start"))
    .concat(requiredIfEmptyOriginal("Name is required"))
    .concat(minTrim(3, "Min 3 characters"))
    .concat(maxTrim(30, "Max 30 characters")),

  password: Yup.string()
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .test("no-space-anywhere", "Space not allowed", function () {
      const orig = this.originalValue;
      if (orig === null || orig === undefined || orig === "") return true;
      if (typeof orig === "string" && /\s/.test(orig)) return false;
      return true;
    })
    .min(6, "Min 6 characters")
    .test(
      "has-letter",
      "Password must contain at least 1 letter",
      (val) => !val || /[A-Za-z]/.test(val)
    )
    .test(
      "has-number",
      "Password must contain at least 1 number",
      (val) => !val || /\d/.test(val)
    ),
});

// ✅ Habit schema (project-specific CRUD validation, same strict rules)
export const habitSchema = Yup.object().shape({
  title: Yup.string()
    .concat(noLeadingSpace("Space not allowed at start"))
    .concat(requiredIfEmptyOriginal("Habit title is required"))
    .concat(minTrim(2, "Min 2 characters"))
    .concat(maxTrim(50, "Max 50 characters")),

  description: Yup.string().max(200, "Max 200 chars").nullable(),

  category: Yup.string()
    .concat(noLeadingSpace("Space not allowed at start"))
    .concat(requiredIfEmptyOriginal("Category is required")),

  frequency: Yup.string()
    .oneOf(["daily", "weekly", "custom"])
    .required("Frequency is required"),

  priority: Yup.string()
    .oneOf(["high", "medium", "low"])
    .required("Priority is required"),

  startDate: Yup.string().required("Start date is required"),

  reminderTime: Yup.string().nullable(),
});
