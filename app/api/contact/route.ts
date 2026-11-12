import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      company,
      email,
      phone,
      country,
      enquiryType,
      variety,
      quantity,
      message,
    } = body;

    // Basic server-side validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL ?? "exports@bnkgroups.com";
    const apiKey = process.env.RESEND_API_KEY;

    // Build a readable plain-text email body
    const rows = [
      ["Full Name", name],
      ["Company", company || "—"],
      ["Email", email],
      ["Phone", phone || "—"],
      ["Country", country || "—"],
      ["Enquiry Type", enquiryType || "—"],
      ["Rice Variety", variety || "—"],
      ["Quantity", quantity || "—"],
      ["Message", message || "—"],
    ];

    const textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
    const htmlBody = `
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:15px;">
        <tbody>
          ${rows
            .map(
              ([k, v]) => `
            <tr>
              <td style="padding:6px 16px 6px 0;font-weight:600;color:#333;white-space:nowrap;vertical-align:top">${k}</td>
              <td style="padding:6px 0;color:#555">${v}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    if (!apiKey) {
      // No API key configured — log to server console (dev fallback)
      console.log(
        "[Contact Form] RESEND_API_KEY not set. Enquiry received:\n" + textBody
      );
      return NextResponse.json({ ok: true });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "BNK Foods Contact Form <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `New Enquiry from ${name}${company ? ` – ${company}` : ""}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("[Contact Form] Resend error:", err);
      return NextResponse.json(
        { error: "Failed to send message. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Contact Form] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
