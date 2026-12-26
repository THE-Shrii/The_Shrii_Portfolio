// Vercel serverless function, served at /api/contact
import { sendContactMessage } from "../server/contact.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Use POST" });
  }
  // JSON only, so other sites cannot post here with a plain HTML form
  if (!req.headers["content-type"]?.startsWith("application/json")) {
    return res.status(415).json({ success: false, message: "Send JSON" });
  }
  const { status, body } = await sendContactMessage(req.body, process.env);
  return res.status(status).json(body);
}
