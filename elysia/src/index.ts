import { Elysia } from "elysia";
new Elysia()
  .get("/", () => ({ app: "elysia", bun: Bun.version, env: process.env.NODE_ENV, greeting: process.env.GREETING ?? null }))
  .get("/up", () => "ok")
  .ws("/ws", { message: (ws, m) => { ws.send("echo " + m); } })
  .listen({ port: process.env.PORT, hostname: process.env.HOST });
