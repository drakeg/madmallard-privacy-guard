# Agile development plan

Owner: Mad Mallard Solutions. Development cadence: build, test, fix, deploy, verify, then take the next ready backlog item. Use small PRs, review findings against current code, preserve upstream notices, and update SPRINTS.md, BACKLOG.md and RELEASES.md as work progresses. No paid infrastructure without approval.

| Sprint | Scope | Acceptance |
|---|---|---|
| PG-001 | Repository foundation (completed) | License, credits, standards and initial docs merged |
| PG-002 | Local encrypted vault (current) | AES-GCM, unique salt/IV, password derivation, lock, encrypted backup and recovery, no plaintext persistence or network submission, browser and deployed HTTPS/CSP tests |
| PG-003 | Broker directory and authorized discovery | Verified licensing, provenance, explicit identity matching, no bulk disclosure |
| PG-004 | Removal workflows | Preview, consent, minimal disclosure, manual challenges, response status and follow-up |
| PG-005 | Secure accounts and synchronization | Tenant isolation, authentication, encrypted sync, account deletion and recovery tests |
| PG-006 | Monitoring and reporting | Verified removals distinct from requests, recurring checks, exportable evidence |
| PG-007 | Commercial MVP | Authorized customer onboarding, pricing pilot, retention controls and legal review |

## Definition of done
Tests pass, changes reviewed, docs and accurate badges updated, deploy verified, no secrets or personal data in Git or logs. Security defects interrupt planned work. No real-data pilot until PG-002 acceptance and security review pass. Public demo stays synthetic. Track defects in GitHub issues and prioritize risk over cosmetic work.

## Threat model and pilot gate
Browser-local encryption protects stored ciphertext against casual access, not a compromised device, browser extension, malicious deployment or same-origin script. Use separate trusted origin for the vault, strict CSP, no analytics, no third-party runtime code, unique strong passphrase, backup/restore, automatic lock, HTTPS and tested deployment provenance. No cloud account or synchronization in PG-002. No real-data entry until these controls are verified. Never collect government IDs or financial identifiers.
