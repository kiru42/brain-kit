---
status: active
updated: __TODAY__
type: project
outcome: Every billing service runs on the new platform and the legacy cluster is switched off
due: __DUE__
---

# Q3 migration (example)

Fictitious example — replace or archive it. Move the billing services off the legacy cluster onto the new platform without customer-facing downtime.

## Key info
- Tracker: <link to the epic in your ticketing tool>
- Design doc / RFC: <link>
- Stakeholders: <Name> (product owner, decides scope), <Name> (SRE lead, owns the cutover window), <Team> (consumers of the billing API)

## Current state
- Inventory of services in progress; cutover plan not written yet.

## Decisions
- __TODAY__ Migrate service by service behind a feature flag, because a big-bang cutover cannot be rolled back within the maintenance window.
- __TODAY__ Not a lift-and-shift of the old VMs, because it would carry the legacy config debt to the new platform.
