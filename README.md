# paycodex-factory

[![CI](https://github.com/lopezpalacios/paycodex-factory/actions/workflows/ci.yml/badge.svg)](https://github.com/lopezpalacios/paycodex-factory/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Smart-contract factory for the [paycodex](https://github.com/lopezpalacios/paycodex) and [paycodex-onchain](https://github.com/lopezpalacios/paycodex-onchain) knowledge graphs.

> Hardhat 2 - TypeScript - Solidity 0.8.20 - OpenZeppelin 5.x - ethers v6

## Workflow

```mermaid
flowchart LR
    KG1[paycodex KG<br/>incumbent rails] -->|references| Factory
    KG2[paycodex-onchain KG<br/>EVM patterns] -->|sources snippets| Factory[paycodex-factory<br/>Hardhat]
    Factory -->|compile + test + gas| CI[GitHub Actions CI]
    CI -->|RESULTS.md feedback| KG2
    Factory -->|deploy| Networks[hardhat / sepolia / base]
```

The factory is the executable companion to the documentation graphs.

## Quick start

```bash
git clone https://github.com/lopezpalacios/paycodex-factory
cd paycodex-factory
npm install
npm run compile
npm test
npm run test:gas
```

## Layout

```
paycodex-factory/
├── contracts/             demo snippets + mocks/
├── test/                  TypeScript tests
├── scripts/               deploy scripts
├── .github/workflows/     CI
├── hardhat.config.ts
├── package.json
└── RESULTS.md             test + gas + coverage outputs
```

## Test results

See [RESULTS.md](RESULTS.md) - populated by CI.

## License

MIT - see [LICENSE](LICENSE).
