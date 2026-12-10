import { KEYS } from "../keys";
import { BotContext } from "../types/BotContext";
import { Agent, fetch } from "undici";
import { UDMResponse, Wan1 } from "../types/responses/UDMResponse";

function toMbps(bytesPerSecond: number): string {
  return ((bytesPerSecond * 8) / 1_000_000).toFixed(2);
}

function toGB(bytes: number): string {
  return (bytes / 1_000_000_000).toFixed(2);
}

export async function checkUDM(context: BotContext): Promise<void> {
  if (!KEYS.UDM_IP) return;
  
  const dispatcher = new Agent({
    connect: {
      rejectUnauthorized: false,
    },
  });

  try {
    const response = await fetch(
      `http://${KEYS.UDM_IP}/proxy/network/api/s/default/stat/device`,
      {
        headers: {
          "X-API-KEY": KEYS.UDM_KEY ?? "s",
          Accept: "application/json",
        },
        dispatcher,
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result: UDMResponse = (await response.json()) as UDMResponse;

    const gateway = result.data.find((d) => d.type === "udm");

    if (!gateway || !gateway.wan1) {
      throw new Error("UDM WAN interface not found");
    }

    const wan: Wan1 = gateway.wan1;

    const downloadMbps: string = toMbps(wan["rx_bytes-r"] || 0);
    const uploadMbps: string = toMbps(wan["tx_bytes-r"] || 0);
    const totalMbps: string = toMbps(wan["bytes-r"] || 0);

    const downloadedGB: string = toGB(wan.rx_bytes || 0);
    const uploadedGB: string = toGB(wan.tx_bytes || 0);
    const totalGB: string = toGB(wan.rx_bytes + wan.tx_bytes);

    context.udm = {
      downloadMbps,
      uploadMbps,
      totalMbps,

      downloadedGB,
      uploadedGB,
      totalGB,
    };
  } catch (error) {
    console.error("UDM request failed:", error);
  } finally {
    await dispatcher.close();
  }
}
