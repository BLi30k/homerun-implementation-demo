import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-05a8fd00/health", (c) => {
  return c.json({ status: "ok" });
});

// Messages endpoints
app.get("/make-server-05a8fd00/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("message:");
    // Sort by timestamp descending (newest first)
    const sortedMessages = messages.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return c.json({ messages: sortedMessages });
  } catch (error) {
    console.log("Error fetching messages:", error);
    return c.json({ error: "Failed to fetch messages", details: String(error) }, 500);
  }
});

app.post("/make-server-05a8fd00/messages", async (c) => {
  try {
    const body = await c.req.json();
    const { sender, content } = body;

    if (!sender || !content) {
      return c.json({ error: "Sender and content are required" }, 400);
    }

    const messageId = `message:${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const message = {
      id: messageId,
      sender,
      content,
      timestamp: new Date().toISOString(),
    };

    await kv.set(messageId, message);
    return c.json({ success: true, message });
  } catch (error) {
    console.log("Error creating message:", error);
    return c.json({ error: "Failed to create message", details: String(error) }, 500);
  }
});

// Roster endpoints
app.get("/make-server-05a8fd00/roster", async (c) => {
  try {
    const athletes = await kv.getByPrefix("athlete:");
    // Sort by name
    const sortedAthletes = athletes.sort((a, b) => 
      a.name.localeCompare(b.name)
    );
    return c.json({ athletes: sortedAthletes });
  } catch (error) {
    console.log("Error fetching roster:", error);
    return c.json({ error: "Failed to fetch roster", details: String(error) }, 500);
  }
});

app.post("/make-server-05a8fd00/roster", async (c) => {
  try {
    const body = await c.req.json();
    const { name, sport, position, year } = body;

    if (!name || !sport) {
      return c.json({ error: "Name and sport are required" }, 400);
    }

    const athleteId = `athlete:${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const athlete = {
      id: athleteId,
      name,
      sport,
      position: position || "",
      year: year || "",
    };

    await kv.set(athleteId, athlete);
    return c.json({ success: true, athlete });
  } catch (error) {
    console.log("Error creating athlete:", error);
    return c.json({ error: "Failed to create athlete", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);