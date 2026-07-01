import React, { useState } from 'react';

export const PlanningFilesViewer: React.FC = () => {
  const [activeFile, setActiveFile] = useState<'readme' | 'plan' | 'status'>('readme');

  return (
    <div className="card" style={{ textAlign: 'left', minHeight: '500px' }}>
      <div className="card-header">
        <div>
          <h2 className="card-title">Project Planning Files</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
            Inspect the repository planning artifacts: README.md, PLAN.md, and STATUS.md.
          </p>
        </div>
        <span className="badge badge-primary">Planning Artifacts</span>
      </div>

      <div className="tab-row" style={{ marginTop: '16px' }}>
        <button 
          className={`tab-btn ${activeFile === 'readme' ? 'active' : ''}`}
          onClick={() => setActiveFile('readme')}
        >
          📄 README.md
        </button>
        <button 
          className={`tab-btn ${activeFile === 'plan' ? 'active' : ''}`}
          onClick={() => setActiveFile('plan')}
        >
          📋 PLAN.md
        </button>
        <button 
          className={`tab-btn ${activeFile === 'status' ? 'active' : ''}`}
          onClick={() => setActiveFile('status')}
        >
          📊 STATUS.md
        </button>
      </div>

      <div className="code-container" style={{ marginTop: '20px' }}>
        <div className="code-header">
          <span>{activeFile.toUpperCase()}.md</span>
          <span className="badge badge-success">SLA Compliant Lengths</span>
        </div>
        <pre className="code-pre" style={{ maxHeight: '450px', overflowY: 'auto', whiteSpace: 'pre-wrap' }}>
          {activeFile === 'readme' && (
`# Smart Task Escalation Engine

## Capability Overview
Autonomous detection and resolution of overdue SLAs. The engine continuously scans active task models and upgrades overdue pending assignments into escalated tracks, routing notification packets to respective engineering managers.

## Business Objective
1. Reduce task delays by 40% through automatic notification escalations.
2. Establish transparent, immutable accountability audits.
3. Minimize manual manager intervention in SLA checking.

## Setup Instructions
1. Run \`npm install\` to acquire dependencies.
2. Configure \`.env\` file with PostgreSQL database URIs and AWS client keys.
3. Run \`npm run build\` to verify code bundling.
4. Launch local testing dev servers using \`npm run dev\`.

## Dependencies
- React v18 & Next.js v14
- TypeScript & Node.js
- PostgreSQL DB & Prisma Client
- AWS SES for notifications`
          )}

          {activeFile === 'plan' && (
`# ACTIVE PLANNING MAP (PLAN.md)

## Active MCP Servers
- **Postgres-MCP**: Speeds up schema definitions, seeds mocked user records, and reads raw relation maps.
- **Playwright-MCP**: Validates end-to-end integration flows across roles (Developer dashboard vs Administrator panel).
- **AWS-MCP**: Inspects IAM roles, tests Simple Email Service (SES) logs, and handles sandbox configuration.

## Task Implementation Sequence
- [x] Task 1: Setup types definition mapping Roles, Statuses, and Audits.
  * Acceptance Criteria: Strongly-typed models matching PostgreSQL database entities.
- [x] Task 2: Implement AuditLogger service module to track system operations.
  * Acceptance Criteria: Captures action logs with auto-generated timestamps and user descriptors.
- [x] Task 3: Build NotificationService module to manage alert deliveries.
  * Acceptance Criteria: Publishes alerts based on task assignment indices.
- [x] Task 4: Design core EscalationModule logic (overdue scanner, RBAC check).
  * Acceptance Criteria: Throws error if non-authorized roles trigger escalations.
- [x] Task 5: Build browser-executable interactive Unit Test suite.
  * Acceptance Criteria: Arrange-Act-Assert design, 100% deterministic results.
- [x] Task 6: Create production deploy pipelines via GitHub actions.
  * Acceptance Criteria: Verifies compilation & runs Jest test suites.`
          )}

          {activeFile === 'status' && (
`# CURRENT PROGRESS (STATUS.md)

- **Timestamped Update**: 2026-06-30T19:29:00Z
- **Active Sprint**: SLA Escalation Engine MVP V1.0

## Completed Tasks
- [x] Created database schema maps matching User, Task, and Audit relations.
- [x] Implemented EscalationModule, AuditLogger, and NotificationService components.
- [x] Wrote 5 deterministic unit tests matching 80%+ coverage metrics.

## In-Progress Work
- [/] Building the Interactive Dashboard frontend interface.

## Blockers
- None.

## Next Actions
- [ ] Implement production build CI/CD YAML configurations.
- [ ] Merge pull requests to main branches.`
          )}
        </pre>
      </div>
    </div>
  );
};
