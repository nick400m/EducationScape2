import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// GET — return all guestbook entries, newest first
export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("guestbook")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load guestbook." }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST — add a new guestbook entry
export async function POST(req: NextRequest) {
  const { name, message } = await req.json();

  if (!name?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Name and message are required." }, { status: 400 });
  }
  if (name.trim().length > 60) {
    return NextResponse.json({ error: "Name must be 60 characters or fewer." }, { status: 400 });
  }
  if (message.trim().length > 500) {
    return NextResponse.json({ error: "Message must be 500 characters or fewer." }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("guestbook")
    .insert({ name: name.trim(), message: message.trim() })
    .select("id, name, message, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to save entry." }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
