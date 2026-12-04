import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import {
  DAPIMatches,
  DAPISteam,
  getAccoladeNameFromId,
  getHeroNameFromId,
} from "../../steam/deadlockApis";
import deadlockJson from "../../../resources/deadlock.json";
import {
  Metadata,
  Player,
  Accolade,
  MatchInfo,
} from "../../types/steam/Deadlock";
import { GenericNumberObject } from "../../types/Generic";
import { isSendableChannel } from "../../util/typeGuards";
import { getTime } from "../../tasks/taskHelpers";
import { wrapCodeBlockString } from "../../util/commonFunctions";

export default {
  data: new SlashCommandBuilder()
    .setName("dmatch")
    .setDescription("Get metadata about a given match")
    .addNumberOption((opt) =>
      opt
        .setName("id")
        .setDescription("The match ID to query")
        .setRequired(true)
)
    .addNumberOption((opt) =>
      opt
        .setName("user_id")
        .setDescription("Filter to a given user ID")
    ),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.deferReply();

    const matchId: number = interaction.options.getNumber("id") ?? 0;
    const userId: number | null = interaction.options.getNumber("user_id");
    let fetchAttempts = 0;

    while (fetchAttempts < 3) {
      fetchAttempts++;

      try {
        await tryGetMatchData(interaction, matchId, userId);
        break;
      } catch (e) {
        if (fetchAttempts === 1 && isSendableChannel(interaction.channel)) {
          interaction.channel.send(
            `Failed to get match ${matchId}, will retry in 30 minutes (silently)\n${e}`
          );
        }

        setTimeout(() => {}, getTime({ minutes: 30 }));
      }
    }
  },
};

async function tryGetMatchData(
  interaction: ChatInputCommandInteraction,
  matchId: number,
  userId: number | null
) {
  const metadata: Metadata = (await DAPIMatches()
    .metadata({
      matchId,
    })
    .then((a) => a.data)) as Metadata;
  const matchInfo: MatchInfo = metadata.match_info;

  const playersTable: string = await getPlayersTable(matchInfo.players);
  const message = `
Match ID: ${matchInfo.match_id}

**Start Time:** ${matchInfo.start_time}
**Winning Team:** ${matchInfo.winning_team === 0 ? "The Archmother" : "The Hidden King"}
**Duration:** ${sToMS(matchInfo.duration_s)}
**High Skill Range?:** ${f(matchInfo.is_high_skill_range_parties)}
**Low Priority Pool?:** ${f(matchInfo.low_pri_pool)}
**New Player Pool?:** ${f(matchInfo.new_player_pool)}

${wrapCodeBlockString(playersTable)}
`;

  await interaction.followUp(message);

  const deadlockLinks: GenericNumberObject = deadlockJson;
  const accountId: number = userId ?? deadlockLinks[interaction.user.id];

  if (accountId ) {
    const linkedPlayer: Player | undefined = matchInfo.players.find(
      (p) => p.account_id === accountId
    );

    if (linkedPlayer && isSendableChannel(interaction.channel)) {
      await interaction.channel.send(
        `## Accolades\nAvailable if you have linked your account!\n${getPlayerAccolades(linkedPlayer.accolades)}`
      );
    }
  }
}

function sToMS(s: number): string {
  const minutes: number = Math.round(s / 60);
  const seconds: number = s % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function f(b: boolean): string {
  return b ? "Yes" : "No";
}

async function getPlayersTable(players: Player[]): Promise<string> {
  const playerNames: Record<number, string> = {};

  var x = await DAPISteam()
    .steam({ accountIds: players.map((p) => p.account_id) });

  await DAPISteam()
    .steam({ accountIds: players.map((p) => p.account_id) })
    .then((a) => a.data)
    .then((d) => d.map((p) => (playerNames[p.account_id] = p.personaname)));

  const playerData = await Promise.all(
    players.map(async (p) => ({
      name: playerNames[p.account_id].slice(0, 24),
      heroName: await getHeroNameFromId(p.hero_id),
      buildId: "-",
      kills: p.kills,
      deaths: p.deaths,
      assists: p.assists,
      team: p.team,
    }))
  );

  const header = `${"Name".padEnd(24)} ${"Hero".padEnd(12)} Build ID  Kills  Deaths  Assists`;
  const headerBar: string = "-".padEnd(header.length, "-");
  const tableA = `\
${playerData
  .filter((p) => p.team === 0)
  .map(
    (p) =>
      `${p.name.padEnd(24).slice(0, 24)} ${p.heroName.padEnd(12)} ${p.buildId
        .toString()
        .padEnd(8)}  ${p.kills.toString().padStart(5)}  ${p.deaths
        .toString()
        .padStart(5)}  ${p.assists.toString().padStart(7)}`
  )
  .join("\n")}  
`;
  const tableB = `\
${playerData
  .filter((p) => p.team === 1)
  .map(
    (p) =>
      `${p.name.padEnd(24).slice(0, 24)} ${p.heroName.padEnd(12)} ${p.buildId
        .toString()
        .padEnd(8)}  ${p.kills.toString().padStart(5)}  ${p.deaths
        .toString()
        .padStart(5)}  ${p.assists.toString().padStart(7)}`
  )
  .join("\n")}  `;

  const table = `\
${header}
${headerBar}
${tableA}\
*** The Archmother ***

*** The Hidden King ***
${tableB}`;

  return table;
}

function getPlayerAccolades(accolades: Accolade[]) {
  const lineBreakers: number[] = [6, 11, 15, 26];
  const formattedAccolades: string = accolades
    .sort((a, b) => a.accolade_id - b.accolade_id)
    .map(
      (a) =>
        `${lineBreakers.includes(a.accolade_id) ? "\n" : ""}${getAccoladeNameFromId(
          a.accolade_id
        ).padEnd(24)}: ${a.accolade_stat_value.toString().padStart(6)}`
    )
    .join("\n");
  return wrapCodeBlockString(formattedAccolades);
}
