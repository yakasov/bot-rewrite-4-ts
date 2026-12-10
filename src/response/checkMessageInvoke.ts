import { Message } from "discord.js";
import type { BotContext } from "../types/BotContext.d.ts";
import {
  REGEX_STEAM_LINK,
  REGEX_TIME_MATCH,
  THIS_ID_IS_A_PINGING_BOZO,
  THIS_ID_IS_ALWAYS_LATE_TELL_HIM_OFF,
  TWITTER_LINKS,
} from "../consts/constants";
import responsesJson from "../../resources/responses.json";
import { sendSteamDirectLink, swapTwitterLinks } from "./messageReplacements";
import {
  checkMessageReactions,
  checkMoMessage,
  getRandomResponse,
  sendCustomResponse,
} from "./messageResponders";
import { GenericStringOrListObject } from "../types/Generic.js";
import tr from "googletrans";
import cld from "cld";

const responses: GenericStringOrListObject =
  responsesJson as GenericStringOrListObject;

/**
 * Handles miscellaneous invocations and subsequent functions.
 *
 * @param message
 * @param context
 */
export async function checkMessageInvoke(
  message: Message,
  context: BotContext
): Promise<void> {
  if (REGEX_STEAM_LINK.test(message.content)) {
    await sendSteamDirectLink(message);
    return;
  }

  if (
    Object.values(TWITTER_LINKS).some((regex) => regex.test(message.content)) &&
    message.content.includes("status")
  ) {
    await swapTwitterLinks(message);
    return;
  }

  const yemsCheck =
    message.author.id === THIS_ID_IS_ALWAYS_LATE_TELL_HIM_OFF &&
    message.content.match(REGEX_TIME_MATCH);
  const moCheck =
    message.author.id === THIS_ID_IS_A_PINGING_BOZO &&
    (await checkMoMessage(message));

  if (yemsCheck || moCheck) {
    await message.reply(getRandomResponse());
    return;
  }

  for (const [key, value] of Object.entries(responses)) {
    if (` ${message.content.toLowerCase()} `.includes(` ${key} `)) {
      if (typeof value == "string") {
        await sendCustomResponse(message, key, value);
      } else {
        await sendCustomResponse(
          message,
          key,
          value[Math.floor(Math.random() * value.length)]
        );
      }
      return;
    }
  }

  if (context.config.bot.allowResponses) {
    await checkMessageReactions(message, context);
  }
}

export async function checkMessageTranslatable(message: Message): Promise<void> {
  const refetchedMessage = await message.channel.messages.fetch(message.id);
  if (
    refetchedMessage.embeds &&
    refetchedMessage.embeds.length > 0 &&
    refetchedMessage.embeds[0].data &&
    refetchedMessage.embeds[0].data.description
  ) {
    tryTranslate(message, refetchedMessage.embeds[0].data.description);
  }
}

export async function tryTranslate(message: Message, text: string): Promise<void> {
  try {
    const detection = await cld.detect(text);

    if (
      detection.languages.some((lang) => lang.code != "en" && lang.percent > 33)
    ) {
      const translation = await tr(text);

      const repliedMessage: Message = await message.reply(
        translation.text.split("**[💬]")[0]
      );
      await repliedMessage.suppressEmbeds();
    }
  } catch (error: unknown) {
    console.error(error);
  }
}
