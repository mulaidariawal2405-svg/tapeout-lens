// Verify TapeOut factory on X Layer mainnet (chain 196) via public RPC.
// Read-only. No wallet, no signing, no spend.
import { JsonRpcProvider, Contract } from "ethers";

const RPC = "https://rpc.xlayer.tech";
const FACTORY = "0x1f09daefa827f02cbb40967cc91b259763760761";
const MARKET = "0xd89f358c48a7B632c9845af2a02A32eB90DD75DB";

const FACTORY_ABI = [
  "function cpuCount() view returns (uint256)",
  "function cpuAt(uint256 i) view returns (address)",
  "function isCPU(address) view returns (bool)",
];
const PROC_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function totalSupply() view returns (uint256)",
];

const provider = new JsonRpcProvider(RPC);
const factory = new Contract(FACTORY, FACTORY_ABI, provider);

const block = await provider.getBlockNumber();
console.log("X Layer block:", block);

const count = await factory.cpuCount();
console.log("factory.cpuCount():", count.toString());

// First few processors + last few processors
const idxs = [0, 1, 2];
const n = Number(count);
for (let k = 0; k < 5; k++) idxs.push(n - 1 - k);
for (const i of idxs) {
  const addr = await factory.cpuAt(i);
  const isCpu = await factory.isCPU(addr);
  let name = "?", symbol = "?";
  try {
    const proc = new Contract(addr, PROC_ABI, provider);
    name = await proc.name();
    symbol = await proc.symbol();
  } catch (e) {
    name = "(name() failed: " + e.message.slice(0, 60) + ")";
  }
  console.log(`cpu #${i}: ${addr} isCPU=${isCpu} name="${name}" symbol="${symbol}"`);
}

// Market contract: check code exists
const mcode = await provider.getCode(MARKET);
console.log("market code length:", (mcode.length - 2) / 2, "bytes");
