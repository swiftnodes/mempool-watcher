import "dotenv/config";

const KEY = process.env.SWIFTNODES_API_KEY || "YOUR_KEY";
const ws = (slug) => `wss://rpc.swiftnodes.io/ws/${slug}?key=${KEY}`;

export const CHAINS = {
  eth:      { name: "Ethereum",        wsUrl: ws("eth"),      explorerTx: "https://etherscan.io/tx/",            nativeSymbol: "ETH" },
  base:     { name: "Base",            wsUrl: ws("base"),     explorerTx: "https://basescan.org/tx/",            nativeSymbol: "ETH" },
  bsc:      { name: "BNB Smart Chain", wsUrl: ws("bsc"),      explorerTx: "https://bscscan.com/tx/",             nativeSymbol: "BNB" },
  arbitrum: { name: "Arbitrum One",    wsUrl: ws("arbitrum"), explorerTx: "https://arbiscan.io/tx/",             nativeSymbol: "ETH" },
  optimism: { name: "Optimism",        wsUrl: ws("optimism"), explorerTx: "https://optimistic.etherscan.io/tx/", nativeSymbol: "ETH" },
  polygon:  { name: "Polygon",         wsUrl: ws("polygon"),  explorerTx: "https://polygonscan.com/tx/",         nativeSymbol: "POL" },
};

export function getChain() {
  const slug = (process.env.CHAIN || "base").toLowerCase();
  const chain = CHAINS[slug];
  if (!chain) {
    throw new Error(`Unknown chain "${slug}". Supported: ${Object.keys(CHAINS).join(", ")}`);
  }
  return { ...chain, slug };
}
