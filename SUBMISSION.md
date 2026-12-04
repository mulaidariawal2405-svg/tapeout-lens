# TapeOut Lens — Submission Pack (X Layer TapeOut Accelerate)

**Project:** TapeOut Lens — On-chain circuit intelligence for X Layer
**Live app:** (URL to be added after hosting — see README)
**Repo / files:** `~/workspace/xlayer-tapeout-lens/` (index.html, processors.json, verification scripts)
**Demo video:** script in `VIDEO_SCRIPT.md` (awaiting user approval; max 3 min, animated + voiceover)
**Deadline:** 7 Dec 2026, 23:59 UTC (8 Dec 2026, 06:59 WIB)
**Submit via:** Google Form at https://web3.okx.com/xlayer/build-x-series

---

## 1. Product description (for the form)

TapeOut Lens is a read-only intelligence dashboard for the TapeOut protocol on X Layer
mainnet. It reads the TapeOut CPU factory live from the chain (485 processors and
counting), lets anyone browse every processor, resolve any circuit name
(`#ID.processor`, e.g. `1.424`) to its on-chain container, holder, and open status,
and — most importantly — runs a **live risk-circuit simulator**: it evaluates the four
real ViperX Risk Guardian NAND circuits (processor #424) on-chain with a read-only
`eval()` call, so anyone can test whether a trade would pass or be blocked before
any funds move. No wallet, no signing, no gas. Every number shown comes from X Layer
mainnet at the current block.

## 2. Target users

- **Traders and agent operators** who want proof, not promises, that a trading app's
  risk limits are enforced by on-chain logic rather than by a server that can be ignored.
- **Developers building on TapeOut** who need to inspect a processor's circuits,
  verify a circuit's holder and container, and test circuit behaviour before integrating it.
- **Teams and auditors** who want risk rules that no one can silently change, and a
  public, verifiable record of which circuits guard which app.

## 3. Revenue model

- **Free tier:** full explorer, circuit lookup, and the risk-circuit simulator — free forever.
- **Premium alerts (subscription):** notify when a tracked processor changes (new circuits,
  ownership change, container opened) or when a watched circuit's evaluation flips.
- **API for teams (usage-based):** query circuit evaluations and processor data at scale
  for dashboards, bots, and compliance tooling.
- **Featured listings:** projects pay to have their processor featured first in search
  and on the homepage.

## 4. Which TapeOut technology is used (for the form)

- **TapeOut CPU factory on X Layer mainnet** (`0x1f09daefa827f02cbb40967cc91b259763760761`):
  `cpuCount()`, `cpuAt(i)`, `isCPU()` — enumerates all 485 processors.
- **TapeOut processor (Circuits) contracts** (ERC-721): `name()`, `symbol()`,
  `ownerOf(#ID)` — processor identity and circuit holders.
- **TapeOut container opener**: `accountOf(processor, #ID)`, `isOpened(processor, #ID)`
  — resolves a circuit to its ERC-6551 container and open status (TapeKit spec §3.2).
- **Live circuit evaluation — ViperX Risk Guardian, processor #424**
  (`0xb57b56034e2dc25161e2512CfC40b24EA3bee1Fb`): `eval(uint256,bytes)` read call on
  circuits 1–4 (leverage ≤ 20×, slippage ≤ 2%, drawdown ≤ 25%, cooldown ≥ 10 s).
  Verified live on X Layer mainnet: 13/13 pass/fail cases match the documented thresholds.
- **TapeOut market** (`0xd89f358c48a7B632c9845af2a02A32eB90DD75DB`) — referenced; on-chain
  presence verified (proxy, has code).
- Chain: X Layer mainnet (chain ID 196). All reads are public and read-only.

## 5. What is working now (verified)

- [x] Factory read: `cpuCount()` = 485 on X Layer mainnet (block 77,647,556+).
- [x] All 485 processors scanned: `cpuAt(i)` + `name()` + `symbol()` (see `processors.json`).
- [x] ViperX Risk Guardian found: processor #424, `0xb57b…e1Fb`, symbol VXRG.
- [x] Live `eval()` verified: 13/13 cases (4 circuits × pass/fail/boundary) match
  the documented thresholds exactly.
- [x] Frontend built: explorer + circuit lookup + live simulator (`index.html`, JS syntax checked).
- [ ] Live hosted URL — to be published (parent to host as artifact / static site).
- [ ] Demo video — script ready in `VIDEO_SCRIPT.md`, awaiting user approval before production.

## 6. Blockers / notes

- **Testnet contract deploy (optional, not required):** a separate testnet registry
  contract was not deployed because the X Layer testnet faucet requires browser
  interaction (wallet connect + captcha) and cannot be claimed programmatically.
  This does not affect eligibility: the app qualifies by using TapeOut circuits,
  contracts, and on-chain data on X Layer mainnet, which is the stated requirement.
- **No paid accounts, no purchases.** Nothing was submitted. No wallet keys were
  created for the user; the deployer address generated for a possible testnet deploy
  (`0x2b3059048e787576776F7727dc9ba645c33450cF`) holds no funds and its key was not
  persisted in plaintext.
- **Submission needs the user:** the Google Form submit, the demo video upload, and
  any identity/wallet verification for winners must be done by the user (or with the
  user's explicit confirmation). Do not submit without confirmation.
