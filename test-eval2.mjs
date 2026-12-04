// Validate live eval() on VXRG circuits 1-4 with pass and fail inputs.
// Input: 16-bit value, little-endian, 2 bytes. Returns 1 byte: 0x01 pass, 0x00 fail.
import { JsonRpcProvider, Interface, getBytes } from "ethers";

const RPC = "https://rpc.xlayer.tech";
const VXRG = "0xb57b56034e2dc25161e2512CfC40b24EA3bee1Fb";
const provider = new JsonRpcProvider(RPC, 196, { batchMaxCount: 1 });
const iface = new Interface(["function eval(uint256,bytes) view returns (bytes)"]);

function le16(v) {
  return getBytes("0x" + (v & 0xff).toString(16).padStart(2, "0") + ((v >> 8) & 0xff).toString(16).padStart(2, "0"));
}
async function evalCircuit(id, v) {
  const data = iface.encodeFunctionData("eval", [id, le16(v)]);
  const res = await provider.call({ to: VXRG, data });
  const decoded = iface.decodeFunctionResult("eval", res)[0];
  const byte = getBytes(decoded)[0];
  return byte === 1 ? "PASS" : byte === 0 ? "FAIL" : "?" + byte;
}

const cases = [
  [1, 500, "leverage 5.00x (<=20) expect PASS"],
  [1, 2000, "leverage 20.00x (==20) expect PASS"],
  [1, 2001, "leverage 20.01x (>20) expect FAIL"],
  [1, 2500, "leverage 25.00x (>20) expect FAIL"],
  [2, 150, "slippage 1.50% (<=2) expect PASS"],
  [2, 200, "slippage 2.00% (==2) expect PASS"],
  [2, 250, "slippage 2.50% (>2) expect FAIL"],
  [3, 2000, "drawdown 20.00% (<=25) expect PASS"],
  [3, 2500, "drawdown 25.00% (==25) expect PASS"],
  [3, 3000, "drawdown 30.00% (>25) expect FAIL"],
  [4, 15, "cooldown 15s (>=10) expect PASS"],
  [4, 10, "cooldown 10s (==10) expect PASS"],
  [4, 5, "cooldown 5s (<10) expect FAIL"],
];
for (const [id, v, label] of cases) {
  console.log(`circuit ${id} input ${v}: ${await evalCircuit(id, v)} — ${label}`);
}
