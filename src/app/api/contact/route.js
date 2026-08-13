import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const data = await request.json();

    // Silently accept bot submissions so the honeypot is not discoverable.
    if (data.website) {
      return NextResponse.json({ success: true });
    }

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const subject = typeof data.subject === "string" ? data.subject.trim() : "";
    const message = typeof data.message === "string" ? data.message.trim() : "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isInvalid =
      !name ||
      name.length > 100 ||
      !emailPattern.test(email) ||
      email.length > 160 ||
      !message ||
      message.length > 3000 ||
      subject.length > 160;

    if (isInvalid) {
      return NextResponse.json(
        { success: false, error: "Invalid form data." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("Contact webhook is not configured.");
      return NextResponse.json(
        { success: false, error: "Contact service unavailable." },
        { status: 503 }
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        source: "Portfolio Website",
        timestamp: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with status ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(
      "Contact delivery failed:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      { success: false, error: "Failed to send message." },
      { status: 500 }
    );
  }
}
