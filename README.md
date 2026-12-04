# TapeOut Lens — X Layer TapeOut Accelerate

On-chain circuit intelligence for X Layer. Browse every TapeOut processor, resolve any
circuit to its container, and run the live ViperX risk circuits — real NAND logic,
evaluated on-chain, no wallet needed.

**Hackathon:** X Layer TapeOut Accelerate (OKX) — 100,000 USDT pool (1× 20,000; 5× 10,000; 5× 6,000).
**Deadline:** 7 Dec 2026, 23:59 UTC (8 Dec 2026, 06:59 WIB).
**Submit:** Google Form at https://web3.okx.com/xlayer/build-x-series (do NOT submit without user confirmation).

## What it is

A single-page web app (`index.html`, static, no build step) that reads TapeOut
**live from X Layer mainnet (chain 196)** via the public RPC:

- **Processor explorer** — all 485 processors from the factory, newest first, with
  name / symbol / contract address, plus a detail view (holder of circuit #1,
  container address, open status, on-chain name `#ID.processor.tape`).
- **Circuit lookup** — type `#ID.processor` (e.g. `1.424`, `4339.0`) and resolve it
  per the TapeKit spec: `factory.cpuAt()` → `ownerOf()` → `opener.accountOf()` →
  `isOpened()`.
- **Live risk-circuit simulator** — evaluates the four real ViperX Risk Guardian
  NAND circuits (processor #424) on-chain with a read-only `eval(uint256,bytes)` call.
  Enter leverage / slippage / drawdown / cooldown and see PASS/FAIL per circuit plus
  an overall verdict. No wallet, no signing, no gas.

## Verified on-chain (X Layer mainnet, chain 196)

| Item | Address / value | How verified |
|---|---|---|
| TapeOut factory | `0x1f09daefa827f02cbb40967cc91b259763760761` | `eth_getCode` has code; `cpuCount()` = 485 |
| TapeOut market | `0xd89f358c48a7B632c9845af2a02A32eB90DD75DB` | `eth_getCode` has code (proxy) |
| ViperX Risk Guardian (#424) | `0xb57b56034e2dc25161e2512CfC40b24EA3bee1Fb` | Found by scanning all 485 processors; matches ViperX docs |
| Guardian contract | `0x54FaE0b57646365c6e4631E06dFe3d314BA0206A` | ViperX docs (calls `processor.eval`) |
| `eval(uint256,bytes)` | 1-byte return: `0x01` pass / `0x00` fail | 13/13 cases match documented thresholds (see below) |
| X Layer RPC | `https://rpc.xlayer.tech` | `eth_blockNumber` live |

### eval() validation (13/13 correct)

| Circuit | Input | Expected | Got |
|---|---|---|---|
| 1 leverage ≤ 20× | 5.00× / 20.00× / 20.01× / 25.00× | PASS / PASS / FAIL / FAIL | PASS / PASS / FAIL / FAIL |
| 2 slippage ≤ 2% | 1.50% / 2.00% / 2.50% | PASS / PASS / FAIL | PASS / PASS / FAIL |
| 3 drawdown ≤ 25% | 20% / 25% / 30% | PASS / PASS / FAIL | PASS / PASS / FAIL |
| 4 cooldown ≥ 10s | 15s / 10s / 5s | PASS / PASS / FAIL | PASS / PASS / FAIL |

Input encoding: 16-bit value, little-endian, 2 bytes (leverage ×100, slippage/drawdown in
basis points, cooldown in seconds).

## Files

| File | Purpose |
|---|---|
| `index.html` | The app (single file; ethers.js via CDN; open in a browser or serve statically) |
| `processors.json` | Registry of all 485 processors scanned 2026-12-05 (`cpuAt` + `name` + `symbol`) |
| `verify-factory.mjs` | Verifies factory/market on X Layer (read-only) |
| `scan-processors.mjs` | Scans all processors, saves `processors.json` (read-only) |
| `test-eval.mjs`, `test-eval2.mjs` | Validates live `eval()` on VXRG circuits 1–4 (read-only) |
| `VIDEO_SCRIPT.md` | 3-min demo video script (DRAFT — needs user approval before production/upload) |
| `SUBMISSION.md` | Submission pack: description, target users, revenue model, TapeOut tech used, blockers |
| `package.json`, `node_modules/` | `ethers@6` (for the verification scripts only; the app loads ethers from CDN) |

## Run locally

```bash
cd ~/workspace/xlayer-tapeout-lens
# serve the app (any static server works):
python3 -m http.server 8000
# open http://localhost:8000/
# re-run verification (read-only, no wallet):
node verify-factory.mjs
node test-eval2.mjs
```

## Notes / blockers

- **Testnet contract deploy (optional):** not done. The X Layer testnet faucet needs
  browser interaction (wallet connect + captcha) and cannot be claimed programmatically.
  The app qualifies without it: it uses TapeOut circuits, contracts, and on-chain data
  on X Layer mainnet, which is the stated hackathon requirement.
- **No submissions made.** No paid accounts, no purchases. The Google Form submit,
  video upload, and any winner identity/wallet verification are for the user.
- A fresh deployer address was generated for a possible testnet deploy
  (`0x2b3059048e787576776F7727dc9ba645c33450cF`); it holds no funds and its key was
  not persisted in plaintext.
