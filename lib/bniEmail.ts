// Branded HTML for BNI Expo enquiry emails. Table layout and inline styles for email clients.

type BniEnquiry = {
  name: string;
  phone: string;
  email: string;
  invested: string;
  ready: string;
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function bniEmailHtml({ name, phone, email, invested, ready }: BniEnquiry): string {
  const digits = phone.replace(/\D/g, "");
  const whatsapp = `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;

  // Mirrors the site's light theme (app/globals.css). Web fonts are unreliable in email, so these fall back.
  const serif = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
  const sans = "'DM Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

  const detail = (label: string, value: string) => `
    <tr>
      <td style="padding:0 0 12px;">
        <div style="margin-bottom:6px; font-size:13px; color:#333333;">${label}</div>
        <div style="padding:13px 16px; border:1px solid #e9ecef; border-radius:14px; background:#f8f9fa; font-size:15px; font-weight:600; color:#000000; word-break:break-word;">${value}</div>
      </td>
    </tr>`;

  const answer = (question: string, value: string, divider: boolean) => `
    <tr>
      <td style="padding:14px 0; font-size:14px; line-height:1.5; color:#000000;${divider ? " border-top:1px solid #e9ecef;" : ""}">${question}</td>
      <td align="right" style="padding:14px 0 14px 12px;${divider ? " border-top:1px solid #e9ecef;" : ""}">
        <span style="display:inline-block; min-width:40px; padding:6px 14px; border-radius:999px; text-align:center; font-size:13px; font-weight:700; ${
          value === "Yes" ? "background:#f6efe2; border:1px solid #9c6b14; color:#7a4f12;" : "background:#ffffff; border:1px solid #e9ecef; color:#555555;"
        }">${escapeHtml(value)}</span>
      </td>
    </tr>`;

  const button = (href: string, label: string, primary: boolean) => `
    <a href="${escapeHtml(href)}" style="display:inline-block; margin:0 4px 10px; padding:13px 26px; border-radius:999px; font-size:14px; font-weight:700; text-decoration:none; ${
      primary ? "background:#cb0503; border:1px solid #cb0503; color:#faf0dc;" : "background:#ffffff; border:1px solid #e9ecef; color:#000000;"
    }">${label}</a>`;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
</head>
<body style="margin:0; padding:24px 12px; background:#f8f9fa; font-family:${sans};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px; margin:0 auto; background:#ffffff; border:1px solid #e9ecef; border-radius:26px; border-collapse:separate; overflow:hidden;">
    <tr>
      <td align="center" style="padding:20px 24px 28px; background:#fdf3f0; background-image:linear-gradient(180deg, #fceae6 0%, #ffffff 100%);">
        <img src="https://tencroreclub.com/logo/logo-mark.png" width="140" height="140" alt="Ten Crore Club" style="display:block; margin:0 auto; border:0; color:#9c6b14; font-size:18px; font-weight:700;">
        <div style="display:inline-block; margin-top:4px; padding:7px 16px; border-radius:999px; background:#f3e9dc; font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#9c6b14;">BNI Mega Business Owners Expo 2026</div>
        <div style="margin-top:16px; font-family:${serif}; font-size:32px; line-height:1.15; font-weight:700; color:#000000;">New <span style="color:#9c6b14;">expo enquiry</span></div>
        <div style="margin-top:10px; font-size:13px; color:#333333;">Stall 11 &middot; 4&ndash;5 December 2026 &middot; Chennai Trade Centre</div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 28px 4px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          ${detail("Name", escapeHtml(name))}
          ${detail("Phone", escapeHtml(phone))}
          ${detail("Email", `<a href="mailto:${escapeHtml(email)}" style="color:#000000; text-decoration:none;">${escapeHtml(email)}</a>`)}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 28px 20px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e9ecef; border-radius:20px; border-collapse:separate; background:#f8f9fa;">
          <tr><td style="padding:4px 18px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
              ${answer("Already invested in mutual funds?", invested, false)}
              ${answer("Ready to start investing with Ten Crore Club?", ready, true)}
            </table>
          </td></tr>
        </table>
      </td>
    </tr>
    <tr>
      <td align="center" style="padding:0 20px 18px;">
        ${button(`tel:${phone.replace(/[^\d+]/g, "")}`, "Call now", true)}
        ${button(whatsapp, "WhatsApp", false)}
        ${button(`mailto:${email}`, "Reply by email", false)}
      </td>
    </tr>
    <tr>
      <td align="center" style="padding:20px 24px; border-top:1px solid #e9ecef; background:#fbf7f0;">
        <div style="font-family:${serif}; font-size:18px; font-style:italic; color:#9c6b14;">&ldquo;Let Your Investments Fly Higher.&rdquo;</div>
        <div style="margin-top:8px; font-size:11px; color:#6c6c6c;">Received ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST from tencroreclub.com</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
