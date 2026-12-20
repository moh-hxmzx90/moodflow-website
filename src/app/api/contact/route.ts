import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabaseServer";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const MIN_SUBMIT_MS = 800;

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Please enter a valid email address.")
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(5, "Please write a short message (at least 5 characters).")
    .max(4000, "Message must be 4000 characters or fewer."),
  company: z.string().max(200).optional(), // honeypot
  startedAt: z.number().finite().optional(),
});

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Please check your entries.";
    return NextResponse.json(
      { success: false, error: firstIssue },
      { status: 400 }
    );
  }

  const { name, email, message, company, startedAt } = parsed.data;

  // Honeypot check: silently succeed without saving
  if (company && company.trim().length > 0) {
    return NextResponse.json(
      { success: true, message: "Message received. Thank you for writing." },
      { status: 200 }
    );
  }

  // Minimum time-to-submit check when client supplies mount timestamp
  if (typeof startedAt === "number") {
    const elapsed = Date.now() - startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
      return NextResponse.json(
        { success: true, message: "Message received. Thank you for writing." },
        { status: 200 }
      );
    }
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`contact:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const { client: supabase, missing, reason } = getSupabaseServerClient();
  if (!supabase) {
    console.error("[contact] Configuration error:", reason);
    const isDev = process.env.NODE_ENV !== "production";
    return NextResponse.json(
      {
        success: false,
        error: isDev
          ? `Setup required in .env.local: missing or invalid ${missing.join(
              ", "
            )}. Update .env.local and restart the dev server.`
          : "Something went wrong. Please try again in a moment.",
      },
      { status: 503 }
    );
  }

  const { error } = await supabase
    .from("contact_messages")
    .insert({ name, email, message });

  if (error) {
    console.error("[contact] Database insert failed", { code: error.code });
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again in a moment.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: true, message: "Message received. Thank you for writing." },
    { status: 201 }
  );
}
