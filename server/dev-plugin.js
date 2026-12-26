// Serves /api/contact during `npm run dev` and `npm run preview`, using the
// same code as the deployed function. Credentials are read from .env.
import { loadEnv } from "vite";
import { sendContactMessage } from "./contact.js";

export default function contactApi() {
  let env = {};

  const middleware = (req, res) => {
    const reply = (status, body) => {
      res.statusCode = status;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(body));
    };

    if (req.method !== "POST") {
      return reply(405, { success: false, message: "Use POST" });
    }
    if (!req.headers["content-type"]?.startsWith("application/json")) {
      return reply(415, { success: false, message: "Send JSON" });
    }

    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 20000) req.destroy();
    });
    req.on("end", async () => {
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        return reply(400, { success: false, message: "Invalid JSON" });
      }
      const { status, body } = await sendContactMessage(input, env);
      reply(status, body);
    });
  };

  return {
    name: "contact-api",
    configResolved(config) {
      env = loadEnv(config.mode, config.root, "");
    },
    configureServer(server) {
      server.middlewares.use("/api/contact", middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/contact", middleware);
    },
  };
}
