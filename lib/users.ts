// User store backed by Supabase.
// Table: public.users (id uuid, email text unique, password_hash text)
import { supabaseAdmin } from "@/lib/supabase";

export interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
}

export async function getUser(email: string): Promise<StoredUser | undefined> {
  const { data } = await supabaseAdmin
    .from("users")
    .select("id, email, password_hash")
    .ilike("email", email)
    .maybeSingle();

  if (!data) return undefined;
  return { id: data.id, email: data.email, passwordHash: data.password_hash };
}

export async function createUser(user: StoredUser): Promise<void> {
  await supabaseAdmin.from("users").insert({
    id: user.id,
    email: user.email,
    password_hash: user.passwordHash,
  });
}
