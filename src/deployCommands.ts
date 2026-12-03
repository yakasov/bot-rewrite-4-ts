/* eslint-disable */

import { REST, Routes } from "discord.js";
import path from "node:path";
import configJSON from "../resources/config.json";
import { getCommandFiles } from "./util/getCommandFiles";
import { KEYS } from "./keys";
import type { Config } from "./types/Config.d.ts";

const config: Config = configJSON;

async function deployCommands() {
  const commands: any[] = [];
  const commandsDir: string = path.join(__dirname, "commands");
  const commandFiles: string[] = getCommandFiles(commandsDir);

  for (const filePath of commandFiles) {
    const commandModule: any = await import(filePath);
    const command: any = commandModule.default || commandModule;
    if (!command) continue;

    if (command && "data" in command && "execute" in command) {
      commands.push(command.data.toJSON());
    } else {
      console.warn(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`
      );
    }
  }

  const rest: REST = new REST().setToken(KEYS.DISCORD_TOKEN);

  try {
    console.log(
      `Started refreshing ${commands.length} application (/) commands.`
    );

    for (const guild of config.ids.deployGuilds) {
      const data: any = await rest.put(
        Routes.applicationGuildCommands(
          KEYS.DISCORD_CLIENT_ID,
          guild
        ),
        { body: commands }
      );
      
      console.log(
        `Successfully reloaded ${
          (data as any[]).length
        } application (/) commands in guild ${guild}.`
      );
    }
  } catch (error) {
    console.error("deployCommands Error", error);
  }
}

if (require.main === module) {
  deployCommands().catch(console.error);
}
