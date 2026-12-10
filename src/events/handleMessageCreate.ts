import { Message } from "discord.js";
import { BotContext } from "../types/BotContext";
import { scryfallInvoke } from "../scryfall/invoke";
import { addToStats } from "../stats/statsHelpers";
import { checkMessageInvoke, checkMessageTranslatable } from "../response/checkMessageInvoke";
import { goodreadsInvoke } from "../books/goodreads/invoke";
import { movieInvoke } from "../movies/invoke";

export async function handleMessageCreate(
  message: Message,
  context: BotContext
): Promise<void> {
  if (message.author.bot) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    await checkMessageTranslatable(message);

    return;
  }

  if (!message.guild) return;

  await scryfallInvoke(message);
  await goodreadsInvoke(message);
  await movieInvoke(message);
  await checkMessageInvoke(message, context);

  addToStats(
    {
      guildId: message.guild.id,
      type: "message",
      userId: message.author.id,
    },
    context
  );
}
