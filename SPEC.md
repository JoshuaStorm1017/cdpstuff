# CdpStuff Product Specification

## Paid Product Being Replaced

Segment, Tealium, mParticle, RudderStack Cloud, Hightouch, and enterprise customer data platform governance modules.

## User Pain And Pricing / Lock-In Problem

Data, marketing, and product teams pay large event-volume, profile-count, workspace, destination, and support fees to govern tracking plans, event schemas, identity rules, audience definitions, consent controls, and activation history. The tracking plan, schema decisions, suppression rationale, destination mappings, and audience membership history are often locked into proprietary consoles and difficult to export in a clean operational shape.

## Anti-Lock-In Headline

Own your customer data plan, event schema decisions, audience logic, consent rules, and activation history in portable local data.

## Exact User Workflows

- Open the dashboard and review tracked sources, events needing review, active audiences, destination sync health, consent conflicts, and recent activity.
- Create and edit data sources with owner, platform, environment, health status, volume estimate, tracking plan, and notes.
- Manage event schemas with source, event name, category, required properties, data classification, status, steward, and version notes.
- Track identity rules with namespace, match strategy, priority, conflict handling, owner, and review status.
- Build audience definitions with segment logic, owner, destination, sync cadence, consent policy, size estimate, and status.
- Manage destination mappings with destination type, field mapping, sync mode, suppression rules, last sync, status, and error notes.
- Track consent and suppression rules with jurisdiction, purpose, policy basis, affected destinations, review date, and owner.
- Archive or restore stale sources, events, identity rules, audiences, destinations, and consent policies.
- Import a workspace JSON snapshot and export all customer data governance records as JSON / CSV.

## Data Model

- Workspace: organization name, default environment, governance policy, data stewards, approved destinations, local session.
- Sources: title, owner, platform, environment, health status, monthly events, tracking plan, notes, tags, timestamps, archive state.
- Events: source relation, event name, category, status, data classification, steward, required properties, version notes.
- Identity rules: title, namespace, match strategy, priority, conflict handling, owner, status, notes.
- Audiences: title, owner, destination relation, sync cadence, consent policy, size estimate, status, logic summary.
- Destinations: title, destination type, sync mode, status, field mapping, suppression rules, last sync date, error notes.
- Consent rules: title, jurisdiction, purpose, policy basis, owner, review date, affected destinations, status, notes.
- Activity: actor, action, entity type, entity id, metadata, created timestamp.

## Must-Have Screens

- Dashboard with computed governance metrics, event status breakdown, activation queue, recent activity, and open data exits.
- Sources workbench with search, filters, sorting, create, edit, archive, restore, export, and detail inspection.
- Event schema workbench with source, category, classification, steward, version, and status filters.
- Identity rules workbench with namespace, strategy, priority, conflict handling, and approval filters.
- Audiences workbench with destination, cadence, consent policy, size, and status filters.
- Destinations workbench with sync mode, destination type, suppression rules, last sync, and error tracking.
- Consent rules workbench with jurisdiction, purpose, policy basis, review date, and affected destination tracking.
- Workspace settings for governance policy, stewards, default environment, approved destinations, and deployment context.
- Import workspace JSON flow and per-entity JSON / CSV exports.

## Local / Self-Hosted Behavior

- Runs with Node 24 using local JSON persistence and no paid SaaS credentials.
- Uses `CDPSTUFF_DATA` to relocate the durable store for mounted volumes or backups.
- Keeps all customer data governance workflow history in a local audit activity feed.
- Supports unlimited sources, events, identity rules, audiences, destinations, consent rules, and exports by default.
- Exports every collection as JSON and CSV plus one full workspace JSON snapshot.

## Acceptance Criteria

- Users can create, inspect, edit, archive, and restore every core entity.
- Users can search, filter, and sort collection tables.
- Dashboard metrics are computed from local persisted records.
- Workflow actions mutate real persisted state and append audit activity.
- Settings updates persist and are included in exports.
- Importing a workspace JSON snapshot replaces local operational data and logs the import.
- Empty, loading, error, and validation states are present for core flows.
- No core workflow requires a third-party paid credential.
- Secret scan, lint scan, tests, typecheck, and build pass before publishing.

## Validation Commands

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
npm run secret-scan
```

Rendered validation should load `http://127.0.0.1:4201`, verify dashboard content, select an event schema, run the approve-schema workflow action, and confirm the status changes.

## GitHub Publishing Expectations

- Confirm `gh api user --jq .login` returns `JoshuaStorm1017` before any GitHub write.
- Set local git config to `user.name=JoshuaStorm1017` and `user.email=JoshuaStorm1017@gmail.com`.
- Run validation and no-secret scan immediately before committing.
- Create or update public repo `JoshuaStorm1017/cdpstuff`.
- Push only this Codex-owned directory after validation succeeds.
