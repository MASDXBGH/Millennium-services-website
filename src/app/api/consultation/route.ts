import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot check: quietly succeed for bots
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ ok: true, reference: "MAS-OK" });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Please provide your name, email address, and phone number." },
        { status: 400 }
      );
    }

    const reference = `MAS-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const payload = {
      reference,
      name,
      email,
      phone,
      goal: String(body.goal ?? ""),
      destination: String(body.destination ?? ""),
      routeTitle: String(body.routeTitle ?? ""),
      source: String(body.source ?? "Website"),
      notes: String(body.notes ?? ""),
      receivedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {
        // Do not expose internal webhook errors to visitor
      });
    }

    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
