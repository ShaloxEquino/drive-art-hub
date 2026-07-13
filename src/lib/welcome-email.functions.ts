import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  toEmail: z.string().email().max(255),
  toName: z.string().max(120).optional(),
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string),
  );
}

function buildWelcomeHtml(name: string): string {
  const safeName = escapeHtml(name);
  const dashUrl = "https://drive-art-hub.lovable.app/shop";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Welcome to Drive Art Hub</title></head>
<body style="margin:0;padding:0;background:#0a0a0d;font-family:'Helvetica Neue',Arial,sans-serif;color:#e7e7ea;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0d;padding:32px 12px;">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:linear-gradient(180deg,#101014 0%,#0b0b0f 100%);border:1px solid rgba(255,255,255,0.08);border-radius:20px;overflow:hidden;">
      <tr><td style="padding:32px 40px 8px 40px;">
        <div style="font-size:11px;letter-spacing:.42em;color:#9b7cff;text-transform:uppercase;">Velocity · Drive Art Hub</div>
      </td></tr>
      <tr><td style="padding:8px 40px 0 40px;">
        <h1 style="margin:0;font-family:'Bebas Neue','Helvetica Neue',Arial,sans-serif;font-size:44px;line-height:1.05;letter-spacing:.04em;color:#ffffff;">Welcome to Drive Art Hub</h1>
      </td></tr>
      <tr><td style="padding:20px 40px 0 40px;font-size:15px;line-height:1.65;color:#c9c9d1;">
        <p style="margin:0 0 14px 0;">Hello ${safeName},</p>
        <p style="margin:0 0 14px 0;">Thank you for joining Drive Art Hub.</p>
        <p style="margin:0 0 14px 0;">Your account has been created successfully, and you're ready to start collecting cinematic, AI-generated automotive artwork.</p>
        <p style="margin:0 0 8px 0;">With your account you can:</p>
        <ul style="margin:0 0 16px 20px;padding:0;color:#c9c9d1;">
          <li style="margin:4px 0;">Generate AI images from text prompts</li>
          <li style="margin:4px 0;">Manage and organize your creations</li>
          <li style="margin:4px 0;">Access your personal dashboard</li>
          <li style="margin:4px 0;">Stay updated with new features</li>
        </ul>
        <p style="margin:0 0 24px 0;">If you have any questions or need assistance, our support team is here to help.</p>
      </td></tr>
      <tr><td align="left" style="padding:4px 40px 32px 40px;">
        <a href="${dashUrl}" style="display:inline-block;background:#6d4bff;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:999px;font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:600;">Start Creating</a>
      </td></tr>
      <tr><td style="padding:20px 40px 28px 40px;border-top:1px solid rgba(255,255,255,0.06);font-size:11px;color:#7a7a85;text-align:center;letter-spacing:.12em;text-transform:uppercase;">
        © Drive Art Hub. All rights reserved.
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

export const sendWelcomeEmail = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY not configured");

    const name = data.toName?.trim() || data.toEmail.split("@")[0];
    const html = buildWelcomeHtml(name);

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Drive Art Hub <onboarding@resend.dev>",
        to: [data.toEmail],
        subject: "Welcome to Drive Art Hub",
        html,
      }),
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`Welcome email failed [${res.status}]:`, text.slice(0, 300));
      throw new Error(`Resend ${res.status}`);
    }
    console.log(`Welcome email sent to ${data.toEmail}`);
    return { ok: true };
  });
