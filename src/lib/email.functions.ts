import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  orderId: z.string().min(1).max(64),
  toEmail: z.string().email().max(255),
  toName: z.string().max(120).optional(),
  productTitle: z.string().min(1).max(200),
  productImage: z.string().url().max(2000).optional(),
  size: z.string().min(1).max(64),
  price: z.number().min(0).max(1_000_000),
  pointsEarned: z.number().min(0).max(100_000),
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string),
  );
}

function buildInvoiceHtml(d: z.infer<typeof schema>): string {
  const date = new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka" });
  const subtotal = d.price;
  const total = d.price;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Invoice ${escapeHtml(d.orderId)}</title>
<style>
  body{font-family:Arial,Helvetica,sans-serif;background:#fff;color:#111;margin:0;padding:32px}
  .wrap{max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:12px;overflow:hidden}
  .head{background:#0f0f12;color:#fff;padding:24px 28px;display:flex;justify-content:space-between;align-items:center}
  .brand{font-size:20px;letter-spacing:.3em}
  .meta{padding:20px 28px;border-bottom:1px solid #eee;font-size:13px;color:#444}
  .row{display:flex;justify-content:space-between;padding:4px 0}
  table{width:100%;border-collapse:collapse}
  th,td{padding:14px 28px;text-align:left;font-size:14px;border-bottom:1px solid #eee}
  th{background:#fafafa;text-transform:uppercase;letter-spacing:.15em;font-size:11px;color:#666}
  .total{padding:18px 28px;display:flex;justify-content:space-between;font-weight:700;font-size:16px;background:#fafafa}
  .foot{padding:18px 28px;font-size:12px;color:#666;text-align:center}
  .pts{display:inline-block;background:#efe7ff;color:#5b2bd9;padding:4px 10px;border-radius:999px;font-size:12px;margin-top:6px}
</style></head><body>
<div class="wrap">
  <div class="head"><div class="brand">VELOCITY</div><div>Invoice</div></div>
  <div class="meta">
    <div class="row"><span>Invoice #</span><strong>${escapeHtml(d.orderId)}</strong></div>
    <div class="row"><span>Date</span><span>${escapeHtml(date)}</span></div>
    <div class="row"><span>Billed to</span><span>${escapeHtml(d.toName ?? d.toEmail)}</span></div>
    <div class="row"><span>Email</span><span>${escapeHtml(d.toEmail)}</span></div>
  </div>
  <table><thead><tr><th>Item</th><th>Size</th><th style="text-align:right">Price</th></tr></thead>
    <tbody><tr>
      <td>${escapeHtml(d.productTitle)}<div class="pts">+${d.pointsEarned} loyalty pts</div></td>
      <td>${escapeHtml(d.size)}</td>
      <td style="text-align:right">${subtotal.toLocaleString("en-IN")} BDT</td>
    </tr></tbody>
  </table>
  <div class="total"><span>Total</span><span>${total.toLocaleString("en-IN")} BDT</span></div>
  <div class="foot">Thank you for your order — Designed &amp; Crafted in Bangladesh.<br/>
    Questions? business.abdulhyetamim@gmail.com · +880 1814-080377</div>
</div></body></html>`;
}

export const sendOrderConfirmation = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY not configured");

    const invoiceHtml = buildInvoiceHtml(data);
    const invoiceB64 = Buffer.from(invoiceHtml, "utf8").toString("base64");

    const body = {
      from: "Velocity Posters <onboarding@resend.dev>",
      to: [data.toEmail],
      subject: `Order confirmed · ${data.productTitle} (#${data.orderId})`,
      html: invoiceHtml,
      attachments: [
        {
          filename: `velocity-invoice-${data.orderId}.html`,
          content: invoiceB64,
        },
      ],
    };

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Resend ${res.status}: ${text.slice(0, 300)}`);
    return { ok: true, response: text ? JSON.parse(text) : null };
  });
