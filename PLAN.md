# Active Planning Map (PLAN.md)

## Active MCP Servers

- **postgresql-mcp**: Generates clean database relation definitions, schema logs, indexes, and queries in real-time.
- **playwright-mcp**: Runs browser simulation loops across role-based viewports (Admin panel, Manager queue, Developer dashboard).
- **aws-mcp**: Configures AWS IAM parameters for SES notification dispatches and verifies container bounds.
- **github-mcp**: Automates git operations, branches, commits, and logs planning updates.

## Task-by-Task Implementation Plan

- [x] **Task 1**: Setup database schema mapping Users, Tasks, and AuditLogs.
  - *Acceptance Criteria*: Strongly-typed model definitions in `src/types.ts` synced with Postgres schemas.
- [x] **Task 2**: Implement core `AuditLogger` service.
  - *Acceptance Criteria*: Action tracker with auto-generated UUIDs and performed-by references.
- [x] **Task 3**: Implement `NotificationService`.
  - *Acceptance Criteria*: Publishes distinct notification queues for alerts and escalations.
- [x] **Task 4**: Implement core `EscalationModule`.
  - *Acceptance Criteria*: Evaluates overdue tasks, throws access denied exceptions on developer roles, and alters database model states.
- [x] **Task 5**: Build interactive browser Unit Tests.
  - *Acceptance Criteria*: Executable tests conforming to the Arrange-Act-Assert pattern.
- [x] **Task 6**: Design automated review PR.
  - *Acceptance Criteria*: Simulates CodeRabbit comments for Security, Edge Cases, Code Duplication, Tests, and Performance with developer resolutions.
- [x] **Task 7**: Integrate all components into the main App dashboard shell.
  - *Acceptance Criteria*: High-fidelity dashboard displaying all components.
- [x] **Task 8**: Build verification validation.
  - *Acceptance Criteria*: Code compiles with 0 errors via `npm run build`.
