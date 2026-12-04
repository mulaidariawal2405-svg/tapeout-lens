// Test candidate `eval` signatures on the ViperX Risk Guardian processor (VXRG #424).
// Read-only eth_call. If a signature is wrong the call reverts; if right it returns data.
import { JsonRpcProvider, Contract, Interface, toBeHex, getBytes } from "ethers";

const RPC = "https://rpc.xlayer.tech";
const VXRG = "0xb57b56034e2dc25161e2512CfC40b24EA3bee1Fb";
const provider = new JsonRpcProvider(RPC, 196, { batchMaxCount: 1 });

// Candidate 1: eval(uint256,bytes) — circuit 1, input 500 (5.00x leverage) little-endian 2 bytes
const iface1 = new Interface(["function eval(uint256,bytes) view returns (bytes)"]);
const data1 = iface1.encodeFunctionData("eval", [1, getBytes("0xf401")]);
// Candidate 2: eval(uint256,uint256) — circuit 1, input 500
const iface2 = new Interface(["function eval(uint256,uint256) view returns (uint256)"]);
const data2 = iface2.encodeFunctionData("eval", [1, 500]);
// Candidate 3: eval(uint256,bytes32)
const iface3 = new Interface(["function eval(uint256,bytes32) view returns (bytes32)"]);
const data3 = iface3.encodeFunctionData("eval", [1, toBeHex(500, 32)]);

for (const [label, data] of [["eval(uint256,bytes)", data1], ["eval(uint256,uint256)", data2], ["eval(uint256,bytes32)", data3]]) {
  try {
    const res = await provider.call({ to: VXRG, data });
    console.log(label, "=> OK, returned:", res);
  } catch (e) {
    console.log(label, "=> REVERT:", (e.message || "").slice(0, 120));
  }
}
