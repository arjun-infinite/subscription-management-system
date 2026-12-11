"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  createStaffSchema,
  fieldErrorState,
  type AuthActionState,
} from "@/lib/validation/auth";

type AuthorizationResult =
  | { ok: true }
  | { ok: false; message: string };

async function requireAdminAction(): Promise<AuthorizationResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "You must be signed in." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return { ok: false, message: "Only admins can manage staff accounts." };
  }

  return { ok: true };
}

export async function createStaff(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const authorization = await requireAdminAction();
  if (!authorization.ok) {
    return { status: "error", message: authorization.message };
  }

  const parsed = createStaffSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return fieldErrorState(parsed.error);
  }

  try {
    const admin = createAdminClient();
    const { error } = await admin.auth.admin.createUser({
      email: parsed.data.email,
      password: parsed.data.password,
      email_confirm: true,
      user_metadata: { full_name: parsed.data.fullName },
      app_metadata: { role: "staff" },
    });

    if (error) {
      const normalized = error.message.toLowerCase();
      if (
        normalized.includes("already") ||
        normalized.includes("registered") ||
        normalized.includes("exists")
      ) {
        return {
          status: "error",
          fieldErrors: {
            email: ["An account with this email already exists."],
          },
        };
      }
      return { status: "error", message: error.message };
    }
  } catch {
    return {
      status: "error",
      message:
        "Unable to create the staff account. Verify SUPABASE_SERVICE_ROLE_KEY is configured on the server.",
    };
  }

  revalidatePath("/admin/users");

  return {
    status: "success",
    message: `Staff account created for ${parsed.data.email}.`,
  };
}
