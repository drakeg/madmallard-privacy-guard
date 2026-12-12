# White-label product architecture

A deployer must be able to present Privacy Guard as one cohesive product under their own brand. Integrate upstream engines behind internal adapters and a unified UI; do not expose separate upstream dashboards or require end customers to configure each engine. Mad Mallard branding is the default, not a hardcoded requirement.

## Packaging and configuration
Support one self-hosted Docker Compose package with unified navigation, authentication when introduced, configuration, persistent storage and documented upgrades. Offer single-organization deployments first; hosted multi-tenant branding follows proven isolation. Do not require hosted paid services.

Use a validated versioned brand configuration with defaults and fallbacks: application/company names, logo, favicon, accessible semantic colors, typography, domain, support contacts, legal links, email sender identity and templates, report headers and portal metadata. Keep secrets separate. Provide an authorized administrator branding editor with preview, reset and export/import; support safe locally hosted raster assets, not arbitrary HTML, scripts, CSS or remote tracking. Verify sender domains and custom domains independently. Do not change encryption storage identifiers based on brand names. Changing origin requires deliberate encrypted backup/restore; never silently strand a vault.

## License and disclosure
White-labeling does not erase upstream copyright, license or NOTICE requirements. Keep an accessible Credits/Open Source Licenses page and distributed notices. Review exact component and dataset licenses, modifications, commercial rights, trademark restrictions and external service terms. Do not imply customer authorship of upstream work or affiliation with upstream maintainers. Noncommercial material remains excluded from commercial distribution absent permission.

## Security and acceptance
Brand settings must not relax CSP, introduce network requests from the local vault, or leak profile information. Sanitize/validate all configurable text and assets, enforce authorization, isolate tenant assets and data, and verify accessible contrast. Test a second fictional brand across navigation, login, workspace, reports, emails, favicon and metadata as those surfaces become available. Verify absence of unintended Mad Mallard/upstream branding on ordinary customer-facing screens while legally required notices remain accessible. Test upgrade and reset without losing data; test cross-tenant isolation before hosted resale.

## Delivery priority
Introduce shared brand tokens/configuration during the personal MVP, without delaying security acceptance. Complete administration, reports, email/domain configuration and packaged deployment before a white-label commercial release. No claims of implemented white-label capability until end-to-end tests pass.
