import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 3000;
const wss = new WebSocketServer({ port: PORT });

console.log(`✅ Server on port ${PORT}`);

wss.on("connection", (ws) => {
  console.log("🎮 Minecraft connected!");

  ws.send(JSON.stringify({
    header: { requestId: "1", messagePurpose: "subscribe", version: 1 },
    body: { eventName: "PlayerMessage" }
  }));

  ws.on("message", async (data) => {
    try {
      const msg = JSON.parse(data.toString());
      if (msg.body?.eventName === "PlayerMessage") {
        const chatMsg = msg.body.properties.Message;
        ws.send(JSON.stringify({
          header: { requestId: Date.now().toString(), messagePurpose: "commandRequest", version: 1 },
          body: { command: `/tellraw @a {"rawtext":[{"text":"§b[AI] §fYou said: ${chatMsg}"}]}` }
        }));
      }
    } catch (e) { console.error(e); }
  });
});
