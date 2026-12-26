import { Database } from "bun:sqlite";
const db = new Database(":memory:");
const sqlite = (db.query("select sqlite_version() v").get() as { v: string }).v;
export default { fetch: () => Response.json({ app: "plain", bun: Bun.version, sqlite }) };
