
import express from "express";
import { BotFrameworkAdapter } from "botbuilder";

import { TeamsBot } from "../src/TeamsBot" // Tu clase con la lógica del bot
import * as path from "path";
import * as dotenv from "dotenv";

// Cargar variables de entorno
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const port = process.env.PORT || 3978;

// Configurar Bot Framework Adapter
const adapter = new BotFrameworkAdapter({
  appId: process.env.MicrosoftAppId,
  appPassword: process.env.MicrosoftAppPassword,
});

// Manejo de errores del adapter
adapter.onTurnError = async (context, error) => {
  console.error(`Error: ${error}`);
  await context.sendActivity("Lo siento, ocurrió un error en el bot.");
};

// Instancia del bot
const bot = new TeamsBot();

// Endpoint para mensajes del bot
app.post("/api/messages", (req, res) => {
  adapter.processActivity(req, res, async (context) => {
    await bot.run(context);
  });
});

// Endpoint de prueba
app.get("/", (_, res) => {
  res.send("✅ Bot is running on Express");
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
