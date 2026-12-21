# Mad Mallard Privacy Guard

[![License](https://img.shields.io/github/license/drakeg/madmallard-privacy-guard)](LICENSE)
[![Issues](https://img.shields.io/github/issues/drakeg/madmallard-privacy-guard)](https://github.com/drakeg/madmallard-privacy-guard/issues)
[![Pull requests](https://img.shields.io/github/issues-pr/drakeg/madmallard-privacy-guard)](https://github.com/drakeg/madmallard-privacy-guard/pulls)

Local-first personal privacy management and authorized data broker removal workflows.

[External prototype](https://madmallard-privacy-guard.vercel.app) — synthetic data only. Do not enter personal information. The prototype is currently deployed independently of this repository.

## Acknowledgments
Inspired by [f*ck data brokers](https://databrokers.dev/) ([source](https://github.com/gary23w/f-ck_data_brokers)). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for upstream credits, licenses and integration status.

## Development
See [AGENTS.md](AGENTS.md), [CONTRIBUTING.md](CONTRIBUTING.md), [SPRINTS.md](SPRINTS.md), [BACKLOG.md](BACKLOG.md) and [RELEASES.md](RELEASES.md).

## Roadmap
[Agile plan and security acceptance criteria](docs/AGILE_PLAN.md). The local vault is under development; do not enter real information into the public prototype.

The experimental vault source is in `vault/`; deploy that directory as its own isolated origin, never alongside the public demo. Use synthetic data only until documented security acceptance passes. Run `node --test tests/*.test.mjs`.

## Pilot workspace
The manual workspace records exposure cases and drafts in the encrypted vault. No automatic broker search or transmission. Deployer name and palette are configurable in vault/brand.mjs. See [pilot criteria](docs/PERSONAL_PILOT.md) and [branding requirements](docs/WHITE_LABEL.md). Synthetic data only until acceptance.
