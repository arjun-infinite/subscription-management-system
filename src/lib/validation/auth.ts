import { z } from "zod";

export type AuthFieldErrors = Record<string, string[]>;

export type AuthActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: AuthFieldErrors;
};

export const initialAuthState: AuthActionState = { status: "idle" };

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.");

/**
 * Brightloop password policy: more than 8 characters with at least one
 * uppercase letter, one lowercase letter and one special character.
 */
export const passwordSchema = z
  .string()
  .min(9, "Use at least 9 characters.")
  .max(72, "Use 72 characters or fewer.")
  .regex(/[A-Z]/, "Add at least one uppercase letter.")
  .regex(/[a-z]/, "Add at least one lowercase letter.")
  .regex(/[^A-Za-z0-9]/, "Add at least one special character.");

export const PASSWORD_REQUIREMENTS =
  "At least 9 characters, including an uppercase letter, a lowercase letter and a special character.";

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required."),
});

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(120, "Name is too long."),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const createStaffSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter the staff member's full name.")
    .max(120, "Name is too long."),
  email: emailSchema,
  password: passwordSchema,
});

/** Convert a ZodError into the field-error shape used by the auth forms. */
export function fieldErrorState(error: z.ZodError): AuthActionState {
  const { fieldErrors } = z.flattenError(error);
  const clean: AuthFieldErrors = {};

  for (const [key, messages] of Object.entries(fieldErrors)) {
    if (Array.isArray(messages) && messages.length > 0) {
      clean[key] = messages;
    }
  }

  return { status: "error", fieldErrors: clean };
}
