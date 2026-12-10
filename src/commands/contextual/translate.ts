import {
  ContextMenuCommandBuilder,
  ApplicationCommandType,
  MessageContextMenuCommandInteraction,
  Message,
} from "discord.js";
import { tryTranslate } from "../../response/checkMessageInvoke";

export default {
  data: new ContextMenuCommandBuilder()
    .setName("Translate")
    .setType(ApplicationCommandType.Message),
  async execute(
    interaction: MessageContextMenuCommandInteraction
  ): Promise<void> {
    const message: Message = interaction.targetMessage;
    let contentToTranslate: string = message.content;

    if (
      message.embeds &&
      message.embeds.length > 0 &&
      message.embeds[0].data &&
      message.embeds[0].data.description
    ) {
      contentToTranslate = message.embeds[0].data.description;
    }

    await tryTranslate(message, contentToTranslate);
  },
};
