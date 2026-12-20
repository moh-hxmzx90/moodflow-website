import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabaseServer";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const MIN_SUBMIT_MS = 800;

const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Please enter a valid email address.")
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  source: z.string().trim().max(40).optional(),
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

  const parsed = waitlistSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
    return NextResponse.json(
      { success: false, error: firstIssue },
      { status: 400 }
    );
  }

  const { email, source, company, startedAt } = parsed.data;

  // Honeypot check: silently succeed without saving
  if (company && company.trim().length > 0) {
    return NextResponse.json(
      { success: true, message: "You're in. Talk soon." },
      { status: 200 }
    );
  }

  // Minimum time-to-submit check when client supplies mount timestamp
  if (typeof startedAt === "number") {
    const elapsed = Date.now() - startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
      return NextResponse.json(
        { success: true, message: "You're in. Talk soon." },
        { status: 200 }
      );
    }
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`waitlist:${ip}`);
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
    console.error("[waitlist] Configuration error:", reason);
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

  const userAgent = req.headers.get("user-agent")?.slice(0, 512) ?? null;

  const { error } = await supabase.from("waitlist").insert({
    email,
    source: source || "website",
    user_agent: userAgent,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        {
          success: true,
          alreadyRegistered: true,
          message: "You're already on the list.",
        },
        { status: 200 }
      );
    }

    console.error("[waitlist] Database insert failed", { code: error.code });
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again in a moment.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      alreadyRegistered: false,
      message: "You're in. Talk soon.",
    },
    { status: 201 }
  );
}
