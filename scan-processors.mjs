// Scan all TapeOut processors on X Layer mainnet, find ViperX Risk Guardian (VXRG)
// and save a compact registry. Read-only. Small batches to respect public RPC limits.
import { JsonRpcProvider, Contract } from "ethers";
import fs from "node:fs";

const RPC = "https://rpc.xlayer.tech";
const FACTORY = "0x1f09daefa827f02cbb40967cc91b259763760761";
const FACTORY_ABI = [
  "function cpuCount() view returns (uint256)",
  "function cpuAt(uint256 i) view returns (address)",
];
const PROC_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
];

const provider = new JsonRpcProvider(RPC, 196, { batchMaxCount: 1 });
const factory = new Contract(FACTORY, FACTORY_ABI, provider);
const count = Number(await factory.cpuCount());
console.log("cpuCount:", count);

const out = [];
const BATCH = 4;
let failed = 0;
for (let start = 0; start < count; start += BATCH) {
  const end = Math.min(start + BATCH, count);
  const jobs = [];
  for (let i = start; i < end; i++) jobs.push(i);
  const results = await Promise.allSettled(jobs.map(async (i) => {
    const addr = await factory.cpuAt(i);
    const proc = new Contract(addr, PROC_ABI, provider);
    const [name, symbol] = await Promise.all([proc.name(), proc.symbol()]);
    return { i, addr, name, symbol };
  }));
  for (const r of results) {
    if (r.status === "fulfilled") out.push(r.value);
    else { failed++; if (failed <= 3) console.log("fail:", r.reason?.message?.slice(0, 120)); }
  }
  if (end % 80 === 0 || end === count) console.log(`scanned ${end}/${count} ok=${out.length} fail=${failed}`);
  await new Promise(r => setTimeout(r, 150));
}

out.sort((a, b) => a.i - b.i);
fs.writeFileSync("processors.json", JSON.stringify(out, null, 1));
console.log("saved", out.length, "processors, failed", failed);

const hits = out.filter(p => /viper|vxrg|risk|guardian/i.test(p.name + " " + p.symbol));
console.log("ViperX/Risk matches:", JSON.stringify(hits, null, 1));
console.log("newest 10:", JSON.stringify(out.slice(-10), null, 1));
