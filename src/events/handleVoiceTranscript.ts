import { Channel, GuildMember } from "discord.js";
import type { BotContext } from "../types/BotContext.d.ts";
import {
  REGEX_SWEAR_JAR,
  THIS_ID_IS_A_CHANNEL_AND_IS_WHERE_THE_VOICE_TRANSCRIPT_SHOULD_BE_LOGGED_LOLOLOLOLOLOL,
} from "../consts/constants.js";
import { isSendableChannel } from "../util/typeGuards.js";

// Keep this filth out of consts
const FILTH: string[] = [
  "shit",
  "shitting",
  "fuck",
  "fucking",
  "fucked",
  "slag",
  "cunt",
  "retard",
  "bitch",
  "whore",
];
const currentPartials: Record<string, string> = {};

/**
 * @deprecated don't use partials for processing, use {@link handleVoiceTranscriptFull} only
 */
export async function handleVoiceTranscriptPartial(
  guildId: string,
  userId: string,
  text: string,
  context?: BotContext
): Promise<void> {
  const partialKey: string = `${guildId}:${userId}`;
  let newText: string;

  // If we have a partial incoming, and no partial is saved, use the whole partial as the new text
  // Otherwise, try and get just the new part of the text
  if (
    currentPartials[partialKey] == "" ||
    currentPartials[partialKey] == null
  ) {
    newText = text;
  } else {
    newText = text.replace(currentPartials[partialKey], "");
  }
  currentPartials[partialKey] = text;

  // await checkSwears(guildId, userId, newText, context);
}

/**
 * Ultimately this could be skipped for {@link checkSwears} but any extra processing can be put here
 */
export async function handleVoiceTranscriptFull(
  guildId: string,
  userId: string,
  text: string,
  context?: BotContext
): Promise<void> {
  await checkSwears(guildId, userId, text, context);
}

/**
 * Add +1 to user nickname if they swear.
 * This updates the nickname in place, eg from [10] John to [11] John
 * 
 * @param guildId 
 * @param userId 
 * @param text this should be the full transcript ideally
 * @param context 
 */
async function checkSwears(
  guildId: string,
  userId: string,
  text: string,
  context?: BotContext
): Promise<void> {
  if (!context) return;

  const member: GuildMember | undefined = context.client.guilds.cache
    .get(guildId)
    ?.members.cache.get(userId);
  const name: string | null = member ? member.displayName : null;

  if (!name) return;

  const match: RegExpMatchArray | null = name.match(REGEX_SWEAR_JAR);
  const number: number = match?.[1] ? Number(match[1]) : 0;
  const nickname: string | undefined = match?.[2];

  if (!nickname) return;

  let newNumber = number;
  for (const word of text.split(" ")) {
    if (FILTH.includes(word.toLowerCase())) {
      newNumber++;
    }
  }

  // Don't set a reason on setNickname since this clogs up the audit log enough as is
  if (newNumber !== number) {
    const newName: string = `[${newNumber}] ${nickname}`;
    await member?.setNickname(newName);
  }

  const botChannel: Channel | undefined = context.client.channels.cache.get(
    THIS_ID_IS_A_CHANNEL_AND_IS_WHERE_THE_VOICE_TRANSCRIPT_SHOULD_BE_LOGGED_LOLOLOLOLOLOL
  );

  if (botChannel && isSendableChannel(botChannel)) {
    await botChannel.send(`${new Date().toLocaleString("en-GB")}: ${text}`);
  }
}
