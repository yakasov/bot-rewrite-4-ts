import { Events, Interaction, Message, VoiceState } from "discord.js";
import configJson from "../resources/config.json";
import type { BotContext } from "./types/BotContext.d.ts";
import { createBotContext } from "./context/createBotContext";
import type { Config } from "./types/Config.d.ts";
import { messagePrototypeCatch } from "./patch/messagePrototypeCatch";
import { loadCommands } from "./commands/loadCommands";
import { handleClientReady } from "./events/handleClientReady";
import { handleInteractionCreate } from "./events/handleInteractionCreate";
import { handleMessageCreate } from "./events/handleMessageCreate";
import { handleVoiceStateUpdate } from "./events/handleVoiceStateUpdate";
import { handleVoiceTranscriptFull } from "./events/handleVoiceTranscript";
import { loadStatsFromDatabase } from "./database/loadFromDatabase";
import { DATABASE_KEYS_PRESENT, KEYS } from "./keys";
import { VoiceRecognitionManager } from "./voice/voiceRecognitionManager";
import { THIS_ID_SHOULD_BE_VOICE_PROCESSED } from "./consts/constants";

process.on("unhandledRejection", (error) => {
  console.error("Unhandled error:", error);
});

const config: Config = configJson;
const botContext: BotContext = createBotContext(config);
const voiceRecognitionManager: VoiceRecognitionManager | null =
  KEYS.AZURE_SPEECH_KEY && KEYS.AZURE_SPEECH_REGION
    ? new VoiceRecognitionManager(
        botContext,
        THIS_ID_SHOULD_BE_VOICE_PROCESSED,
        KEYS.AZURE_SPEECH_KEY,
        KEYS.AZURE_SPEECH_REGION,
        (transcript) =>
          handleVoiceTranscriptFull(
            transcript.guildId,
            transcript.userId,
            transcript.text,
            botContext
          )
      )
    : null;

botContext.client.once(Events.ClientReady, async () => {
  await loadCommands(botContext.client);

  botContext.stats = DATABASE_KEYS_PRESENT
    ? await loadStatsFromDatabase()
    : undefined;
  if (!botContext.stats) botContext.isStatsEnabled = false;

  handleClientReady(botContext);
});
botContext.client.on(Events.InteractionCreate, (interaction: Interaction) =>
  handleInteractionCreate(interaction, botContext)
);
botContext.client.on(Events.MessageCreate, (message: Message) =>
  handleMessageCreate(message, botContext)
);

if (voiceRecognitionManager) {
  botContext.client.on(
    Events.VoiceStateUpdate,
    (oldState: VoiceState, newState: VoiceState) =>
      handleVoiceStateUpdate(
        oldState,
        newState,
        botContext,
        voiceRecognitionManager
      )
  );
}

messagePrototypeCatch();
botContext.client.login();

process.once("SIGINT", () => {
  voiceRecognitionManager?.stopAll();
});

process.once("SIGTERM", () => {
  voiceRecognitionManager?.stopAll();
});
