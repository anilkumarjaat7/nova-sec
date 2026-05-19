import nodemailer from "nodemailer";

type MailInput = {
  to: string;
  subject: string;
  html: string;
};

export async function sendMail({ to, subject, html }: MailInput) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info("[mail:preview]", { to, subject, html });
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? "Nova <no-reply@example.com>",
    to,
    subject,
    html,
  });
}

export function authEmailTemplate(title: string, body: string, href: string) {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#0d1117;color:#f8fafc;padding:32px">
      <div style="max-width:560px;margin:auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:32px">
        <p style="letter-spacing:.24em;text-transform:uppercase;color:#d6b36a;font-size:12px">Nova Worldwide</p>
        <h1 style="font-size:28px;margin:0 0 12px">${title}</h1>
        <p style="color:#cbd5e1;line-height:1.7">${body}</p>
        <a href="${href}" style="display:inline-block;background:#d6b36a;color:#0d1117;text-decoration:none;padding:13px 18px;border-radius:999px;font-weight:700">Continue</a>
      </div>
    </div>
  `;
}
