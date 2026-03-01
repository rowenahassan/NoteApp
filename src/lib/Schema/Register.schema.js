import * as zod from "zod";
export const registerSchema = zod.object({
  name: zod
    .string()
    .nonempty("Name is required")
    .min(3, "Name must be at least 3 characters long")
    .max(20, "Name must be at most 20 characters long"),
  email: zod
    .string()
    .nonempty("Email is required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address",
    ),
  password: zod
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    ),
  age: zod
    .string()
    .nonempty("Age is required")
    .refine((value) => value >= 18, "Age must be at least 18 years old"),
  phone: zod
    .string()
    .nonempty("Phone is required")
    .regex(
      /^01[0125][0-9]{8}$/,
      "Phone number must be Egyptian and start with 010, 011, 012, or 015 followed by 8 digits",
    ),
});