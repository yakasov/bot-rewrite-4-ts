const { Agent, fetch } = require("undici");

const API_URL =
  "https://12.34.56.78/proxy/network/api/s/default/stat/device";

const API_KEY = "1234";

const dispatcher = new Agent({
  connect: {
    rejectUnauthorized: false
  }
});

function toMbps(bytesPerSecond) {
  return (bytesPerSecond * 8 / 1_000_000).toFixed(2);
}

function toGB(bytes) {
  return (bytes / 1_000_000_000).toFixed(2);
}

async function getNetworkStats() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        "X-API-KEY": API_KEY,
        "Accept": "application/json"
      },
      dispatcher
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();

    const gateway = result.data.find(d => d.type === "udm");

    if (!gateway || !gateway.wan1) {
      throw new Error("UDM WAN interface not found");
    }

    const wan = gateway.wan1;

    const downloadMbps = toMbps(wan["rx_bytes-r"] || 0);
    const uploadMbps = toMbps(wan["tx_bytes-r"] || 0);
    const totalMbps = toMbps(wan["bytes-r"] || 0);

    const downloadedGB = toGB(wan.rx_bytes || 0);
    const uploadedGB = toGB(wan.tx_bytes || 0);
    const totalGB = toGB(wan.rx_bytes + wan.tx_bytes);

    console.log("\n========== UDM NETWORK ==========\n");

    console.log(`Download:       ${downloadMbps} Mbps`);
    console.log(`Upload:         ${uploadMbps} Mbps`);
    console.log(`Combined:       ${totalMbps} Mbps`);

    console.log("\n========== TOTAL USAGE ==========\n");

    console.log(`Downloaded:     ${downloadedGB} GB`);
    console.log(`Uploaded:       ${uploadedGB} GB`);
    console.log(`Total:          ${totalGB} GB`);

    console.log("\n================================\n");

  } catch (error) {
    console.error("UDM request failed:", error);
  } finally {
    await dispatcher.close();
  }
}

getNetworkStats();