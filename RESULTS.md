# Test + gas + coverage results

> Last updated: local run 2026-04-25. CI auto-updates on every push.

## CI status

[![CI](https://github.com/lopezpalacios/paycodex-factory/actions/workflows/ci.yml/badge.svg)](https://github.com/lopezpalacios/paycodex-factory/actions/workflows/ci.yml)

## Test summary

**14 passing · 0 failing · ~750ms total**

```
BankIssuedToken (01) — mints, burns, pause
MemoPay (02) — TransferWithMemo event
BatchPayout (03) — multi-recipient single tx
Splitter (05) — basis-points split
WhitelistedToken (06) — T-REX-style transfer guard
FxSwap (11) — atomic two-token swap
DirectDebitMandate (14) — create, collect, cancel
MMFVault (17) — ERC-4626 deposit + redeem
ConditionalPayment (23) — oracle-triggered release
AtomicDvP (31) — cash + security atomic
InvoiceNFT (35) — issue, transfer, settle
```

## Gas costs (method calls)

| Contract | Method | Gas |
|---|---:|---:|
| BankIssuedToken | mint | 73,160 |
| BankIssuedToken | transfer | 53,792 |
| BankIssuedToken | pause | 47,048 |
| MemoPay | transferWithMemo | 60,746 |
| BatchPayout | batchTransfer (5 recipients) | 166,884 |
| Splitter | split | 122,989 |
| WhitelistedToken | issue | 72,013 |
| WhitelistedToken | transfer | 58,109 |
| FxSwap | swap | 87,314 |
| DirectDebitMandate | createMandate | 160,881 |
| DirectDebitMandate | collect (avg) | 77,150 |
| DirectDebitMandate | cancel | 25,462 |
| MMFVault | deposit | 108,110 |
| MMFVault | redeem | 44,376 |
| ConditionalPayment | lock | 217,605 |
| ConditionalPayment | release | 88,186 |
| InvoiceNFT | issue | 183,004 |
| InvoiceNFT | transferFrom | 55,121 |
| InvoiceNFT | settle | 51,343 |

## Deployment costs (one-time)

| Contract | Gas | % block limit |
|---|---:|---:|
| AtomicDvP | 217,672 | 0.4% |
| BankIssuedToken | 926,469 | 1.5% |
| BatchPayout | 282,311 | 0.5% |
| ConditionalPayment | 493,171 | 0.8% |
| DirectDebitMandate | 431,116 | 0.7% |
| FxSwap | 215,524 | 0.4% |
| InvoiceNFT | 1,187,907 | 2.0% |
| MemoPay | 163,403 | 0.3% |
| MMFVault | 1,078,130 | 1.8% |
| Splitter | 433,992 | 0.7% |
| WhitelistedToken | 484,495 | 0.8% |

## Cost interpretation

At 30 gwei base fee (typical L1) and ETH at $3,000:

- Simple transfer (~54k gas): ~$4.86
- Batch transfer to 5 (~167k gas): ~$15
- Atomic FX swap (~87k gas): ~$7.85
- Direct debit collect (~77k gas): ~$6.93

On Base / Arbitrum at 1-10 gwei: divide costs ~30-100x. Typical instant-payment-equivalent transfer < $0.10.

Compare incumbent (paycodex 06-pricing-revenue):

- SCT Inst: €0.05-€0.30
- Card interchange: 1-3% of tx
- SWIFT cross-border wire: $10-50

DLT competitive on L2; L1 expensive for routine but cheap for high-value settlement.

## Reproduce locally

```bash
git clone https://github.com/lopezpalacios/paycodex-factory
cd paycodex-factory
npm install
npm test
REPORT_GAS=true npm test
```

## Stack

- Solidity 0.8.27
- EVM target: cancun
- OpenZeppelin Contracts 5.x
- Hardhat 2.22+, ethers v6
- hardhat-gas-reporter, solidity-coverage
