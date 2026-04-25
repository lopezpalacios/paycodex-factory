# Changelog

All notable changes documented here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-04-25

### Added
- 24 demo contracts mirroring `paycodex-onchain/code/` snippets
- 13 TypeScript test files with 26 unit tests (all passing)
- Hardhat 2.22 + Solidity 0.8.27 (cancun) + OpenZeppelin 5.x
- DevOps tooling: solhint, prettier + plugin-solidity, husky pre-commit, lint-staged
- GitHub Actions multi-stage CI: lint → test (with coverage gate) → gas + slither (parallel) → summary
- Manual deploy workflow with network selection (hardhat / sepolia / base / arbitrum + testnets)
- CodeQL scanning (JS/TS) on PR + weekly schedule
- Dependabot weekly grouping (hardhat, openzeppelin, typescript)
- PR template + bug/feature issue templates + CODEOWNERS
- RESULTS.md with measured gas costs from local run
