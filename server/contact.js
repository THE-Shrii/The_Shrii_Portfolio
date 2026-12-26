// Sends contact form messages through Gmail SMTP. Server-side only: the
// password comes from environment variables and never reaches the browser.
import nodemailer from "nodemailer";

const LIMITS = { name: 100, company: 150, email: 200, phone: 40, message: 5000 };

const fail = (status, message) => ({
  status,
  body: { success: false, message },
});

export async function sendContactMessage(input, env) {
  const data = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = typeof input?.[field] === "string" ? input[field].trim() : "";
    if (value.length > limit) return fail(400, `The ${field} is too long`);
    // only the message may span several lines
    data[field] = field === "message" ? value : value.replace(/[\r\n]+/g, " ");
  }

  // spam trap: a filled hidden field means a bot, so pretend it worked
  if (input?._honey) return { status: 200, body: { success: true } };

  if (!data.name || !data.message) {
    return fail(400, "Name and message are required");
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) {
    return fail(400, "Enter a valid email address");
  }

  const digits = data.phone.replace(/\D/g, "").length;
  if (!/^\+?[\d\s()-]+$/.test(data.phone) || digits < 7 || digits > 15) {
    return fail(400, "Enter a valid mobile number");
  }

  const user = env.SMTP_USER;
  // Google shows app passwords in groups of four; the spaces are not part of it
  const pass = env.SMTP_PASS?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.error("Contact form: SMTP_USER or SMTP_PASS is not set");
    return fail(500, "Email is not set up on the server");
  }

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transport.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: env.CONTACT_TO || user,
      replyTo: { name: data.name, address: data.email },
      subject: `Portfolio message from ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company || "-"}`,
        `Mobile: ${data.phone}`,
        "",
        data.message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form:", error.message);
    return fail(502, "The message could not be sent");
  }

  return { status: 200, body: { success: true } };
}
