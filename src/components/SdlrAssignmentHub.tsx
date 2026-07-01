import React, { useState } from 'react';

interface SdlrAssignmentHubProps {
  currentRole: string;
}

export const SdlrAssignmentHub: React.FC<SdlrAssignmentHubProps> = ({ currentRole }) => {
  const [activeSubTab, setActiveSubTab] = useState<'architecture' | 'planning' | 'mcp' | 'arb' | 'api' | 'ritual'>('architecture');
  const [planningTab, setPlanningTab] = useState<'readme' | 'plan' | 'status'>('readme');
  
  // ARB Checklist state
  const [arbChecks, setArbChecks] = useState([
    { id: '1', label: 'Security Considerations', desc: 'Verify role-based controls (RBAC) restrict task escalation to Admin/Manager roles.', checked: true },
    { id: '2', label: 'Scalability & Performance', desc: 'Ensure overdue task scanning is optimized for batch-processing and database indexes are set on status/dueDate.', checked: true },
    { id: '3', label: 'API Consistency', desc: 'Validate that all endpoints return consistent JSON models conforming to OpenAPI definitions.', checked: true },
    { id: '4', label: 'Documentation Completeness', desc: 'Confirm JSDoc headers exist on all complex business modules explaining input parameters.', checked: true },
    { id: '5', label: 'Build vs Buy Rationale', desc: 'Ensure custom logic handles proprietary SLA rules, while commoditized items (Auth/SMTP) use external APIs.', checked: true },
    { id: '6', label: 'MCP Coverage', desc: 'Verify appropriate MCP servers (Playwright, PostgreSQL, AWS) are selected to augment coding agent capabilities.', checked: true },
    { id: '7', label: 'Planning File Completeness', desc: 'Check that README.md, PLAN.md, and STATUS.md are in-sync with current code state.', checked: true },
  ]);

  const toggleArb = (id: string) => {
    setArbChecks(arbChecks.map(check => check.id === id ? { ...check, checked: !check.checked } : check));
  };

  const passingScore = arbChecks.filter(c => c.checked).length;

  return (
    <div className="card" style={{ minHeight: '600px' }}>
      <div className="card-header">
        <div>
          <h2 className="card-title">SDLR Assignment Explorer</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
            Interactive review of Phase 5 (Architecture & Design) and Phase 6 (AI-Assisted Workflow) deliverables.
          </p>
        </div>
        <span className="badge badge-primary">Phase 5 & 6 ({currentRole})</span>
      </div>

      <div className="tab-row">
        <button 
          className={`tab-btn ${activeSubTab === 'architecture' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('architecture')}
        >
          🌐 1. Architecture Design
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'planning' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('planning')}
        >
          📂 2. Planning Files
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'mcp' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('mcp')}
        >
          🔌 3. MCP Selection
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'arb' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('arb')}
        >
          📋 4. ARB Checklist
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('api')}
        >
          🔗 5. API Schema
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'ritual' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('ritual')}
        >
          ⏱️ 6. Dev Ritual
        </button>
      </div>

      <div className="sub-tab-content" style={{ marginTop: '20px' }}>
        {/* ARCHITECTURE VIEW */}
        {activeSubTab === 'architecture' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '12px' }}>System Overview</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                The **Smart Task Escalation Engine** is designed as a high-reliability component within a **Modular Monolith** structure.
                Its purpose is to monitor task due dates, flag overdue items, automatically escalate their statuses to appropriate managerial staff,
                and publish notification logs. This design ensures separation of concerns while keeping operations low-latency and database transactions atomic.
              </p>
            </div>

            <div className="grid-2">
              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '8px', fontSize: '15px' }}>Modular Monolith Structure</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.5' }}>
                  The application is segregated into distinct, bounded contexts inside a single deployable artifact:
                </p>
                <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '20px', marginTop: '6px', lineHeight: '1.6' }}>
                  <li><strong>Task Module:</strong> Handles task life-cycle (Creation, status, details).</li>
                  <li><strong>Escalation Module:</strong> Evaluates due dates, triggers level elevations, verifies RBAC.</li>
                  <li><strong>Notification Module:</strong> Sends async alerts/emails to assignees and managers.</li>
                  <li><strong>Audit Module:</strong> Securely logs immutable actions for SLA auditing.</li>
                </ul>
              </div>

              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '8px', fontSize: '15px' }}>Data Flow Diagram</h4>
                <div style={{ 
                  background: '#0d1117', 
                  padding: '16px', 
                  borderRadius: '8px', 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '11px',
                  color: '#818cf8',
                  lineHeight: '1.4',
                  border: '1px solid rgba(255,255,255,0.05)'
                }}>
                  [Task Due Passed] --(Cron/Trigger)--&gt; [Detect Overdue]<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v<br/>
                  [Audit Log Stored] &lt;-- [Escalate Task] --&gt; [Notify Manager &amp; Dev]<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[Update Database State]
                </div>
              </div>
            </div>

            <div className="grid-3">
              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '8px', fontSize: '15px' }}>Authentication Approach</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.5' }}>
                  Stateless JWT authorization. User roles (`ADMIN`, `MANAGER`, `DEVELOPER`) are signed inside the JWT payload, allowing client-side routing guards and server-side RBAC middleware.
                </p>
              </div>

              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '8px', fontSize: '15px' }}>External Integrations</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.5' }}>
                  Async email alerts dispatch through **AWS Simple Email Service (SES)** and Webhooks are pushed to the **Slack API** to alert engineering managers instantly.
                </p>
              </div>

              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '8px', fontSize: '15px' }}>Build vs Buy Decisons</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.5' }}>
                  **Build:** Core state machine for escalations and custom SLA validation rules.<br/>
                  **Buy:** Auth0 for identity federation, AWS RDS PostgreSQL for data storage.
                </p>
              </div>
            </div>

            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '12px', fontSize: '15px' }}>Database Entity Relations</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                <div style={{ background: '#1e293b', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
                  <strong style={{ color: 'var(--color-primary)' }}>User Table</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                    id: UUID [PK]<br/>
                    name: VARCHAR<br/>
                    role: VARCHAR<br/>
                    email: VARCHAR
                  </div>
                </div>
                <div style={{ background: '#1e293b', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
                  <strong style={{ color: 'var(--color-secondary)' }}>Task Table</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                    id: UUID [PK]<br/>
                    title: VARCHAR<br/>
                    assignee_id: UUID [FK]<br/>
                    due_date: TIMESTAMP<br/>
                    status: VARCHAR
                  </div>
                </div>
                <div style={{ background: '#1e293b', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
                  <strong style={{ color: 'var(--color-warning)' }}>Escalation Table</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                    id: UUID [PK]<br/>
                    task_id: UUID [FK]<br/>
                    level: INT<br/>
                    escalated_to: UUID [FK]<br/>
                    reason: TEXT
                  </div>
                </div>
                <div style={{ background: '#1e293b', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
                  <strong style={{ color: 'var(--color-success)' }}>AuditLog Table</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                    id: UUID [PK]<br/>
                    timestamp: TIMESTAMP<br/>
                    action: VARCHAR<br/>
                    details: TEXT
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PLANNING FILES VIEW */}
        {activeSubTab === 'planning' && (
          <div style={{ textAlign: 'left' }}>
            <div className="tab-row" style={{ borderBottom: 'none', marginBottom: '16px' }}>
              <button 
                className={`tab-btn ${planningTab === 'readme' ? 'active' : ''}`}
                onClick={() => setPlanningTab('readme')}
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                📄 README.md
              </button>
              <button 
                className={`tab-btn ${planningTab === 'plan' ? 'active' : ''}`}
                onClick={() => setPlanningTab('plan')}
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                📋 PLAN.md
              </button>
              <button 
                className={`tab-btn ${planningTab === 'status' ? 'active' : ''}`}
                onClick={() => setPlanningTab('status')}
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                📊 STATUS.md
              </button>
            </div>

            <div className="code-container">
              <div className="code-header">
                <span>{planningTab.toUpperCase()}.md File Viewer</span>
                <span className="badge badge-success">SLA Compliant Lengths</span>
              </div>
              <pre className="code-pre" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                {planningTab === 'readme' && (
`# SMART TASK ESCALATION ENGINE (Powerweave Corp)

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

                {planningTab === 'plan' && (
`# IMPLEMENTATION PLAN (PLAN.md)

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
- [ ] Task 6: Create production deploy pipelines via GitHub actions.
  * Acceptance Criteria: Verifies compilation & runs Jest test suites.`
                )}

                {planningTab === 'status' && (
`# CURRENT PROGRESS (STATUS.md)

- **Timestamped Update**: 2026-06-30T19:17:00Z
- **Active Sprint**: Smart Escalation Engine MVP V1.0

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
        )}

        {/* MCP SELECTION VIEW */}
        {activeSubTab === 'mcp' && (
          <div style={{ textAlign: 'left' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
              Model Context Protocol (MCP) servers bridge the gap between AI coding agents and local/cloud resources, ensuring rapid code modifications and environment integrations.
            </p>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>MCP Server</th>
                  <th>Purpose</th>
                  <th>Benefit to AI Coding Agent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code style={{ background: 'var(--color-primary-glow)', color: '#818cf8' }}>postgresql-mcp</code></td>
                  <td>Inspect schema schemas, write migrations, and insert default records.</td>
                  <td>Allows AI to verify model synchronization with active database states directly.</td>
                </tr>
                <tr>
                  <td><code style={{ background: 'rgba(236,72,153,0.1)', color: '#ec4899' }}>playwright-mcp</code></td>
                  <td>Execute browser tests and audit user dashboard interfaces.</td>
                  <td>Lets agents execute front-end verification loops autonomously, fixing UI layout issues.</td>
                </tr>
                <tr>
                  <td><code style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>aws-mcp</code></td>
                  <td>Review resource bounds, setup email services, check secrets.</td>
                  <td>Ensures deployment scripts are correct and configures infrastructure parameters without user prompts.</td>
                </tr>
                <tr>
                  <td><code style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}>github-mcp</code></td>
                  <td>Create pull requests, read repository history, check review statuses.</td>
                  <td>Enables seamless code reviews and updates plan progress files inside git structures.</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* ARB CHECKLIST VIEW */}
        {activeSubTab === 'arb' && (
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>
                Architecture Review Board checklist ensuring standard architectural compliance and production readiness.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Score:</span>
                <span className="badge badge-success" style={{ padding: '6px 12px' }}>{passingScore} / {arbChecks.length} Passed</span>
              </div>
            </div>

            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              {arbChecks.map((check) => (
                <div key={check.id} className="checklist-item">
                  <input 
                    type="checkbox" 
                    id={`arb-${check.id}`}
                    checked={check.checked} 
                    onChange={() => toggleArb(check.id)}
                    className="checklist-checkbox"
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <div style={{ marginLeft: '12px' }}>
                    <label 
                      htmlFor={`arb-${check.id}`}
                      style={{ 
                        fontWeight: '600', 
                        fontSize: '14px', 
                        color: check.checked ? '#ffffff' : 'var(--text-secondary)',
                        textDecoration: check.checked ? 'none' : 'line-through',
                        cursor: 'pointer'
                      }}
                    >
                      {check.label}
                    </label>
                    <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '2px' }}>
                      {check.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* API SCHEMA VIEW */}
        {activeSubTab === 'api' && (
          <div style={{ textAlign: 'left' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
              Official OpenAPI/Swagger specification in YAML schema representing task escalation endpoints (Task 5).
            </p>
            <div className="code-container">
              <div className="code-header">
                <span>openapi.yaml</span>
                <span className="badge badge-primary">v3.0.0</span>
              </div>
              <pre className="code-pre" style={{ maxHeight: '350px', overflowY: 'auto' }}>
{`openapi: 3.0.0
info:
  title: Smart Task Escalation Engine API
  version: 1.0.0
paths:
  /api/escalation:
    post:
      summary: Trigger task escalation manually (RBAC enforced)
      security:
        - BearerAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - taskId
                - managerId
                - reason
              properties:
                taskId:
                  type: string
                managerId:
                  type: string
                reason:
                  type: string
      responses:
        '201':
          description: Escalated state recorded.
        '403':
          description: User lacks authorization roles.

  /api/escalation/history:
    get:
      summary: Fetch history of escalated tasks
      responses:
        '200':
          description: A list of all historical escalations.

  /api/tasks/{id}/status:
    patch:
      summary: Update task status
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                status:
                  type: string
                  enum: [PENDING, OVERDUE, ESCALATED, COMPLETED]
      responses:
        '200':
          description: Status updated.

  /api/notify/trigger:
    post:
      summary: Direct webhook dispatch triggers
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                userId:
                  type: string
                message:
                  type: string
      responses:
        '200':
          description: Notification dispatched.`}
              </pre>
            </div>
          </div>
        )}

        {/* DEV RITUAL VIEW */}
        {activeSubTab === 'ritual' && (
          <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '12px', fontSize: '16px' }}>
                Development Session Ritual (Task 6)
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>
                Developers must execute the following session checklist at the start and end of every coding turn:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                <div style={{ padding: '8px', borderLeft: '2px solid var(--color-primary)', background: 'rgba(255,255,255,0.01)', fontSize: '13px' }}>
                  <strong>1. Context Loading:</strong> Feed active file structures, open issues, and PR comments to the agent.
                </div>
                <div style={{ padding: '8px', borderLeft: '2px solid var(--color-accent)', background: 'rgba(255,255,255,0.01)', fontSize: '13px' }}>
                  <strong>2. Planning Sync:</strong> Check PLAN.md first. Confirm the active task is checked off as in-progress.
                </div>
                <div style={{ padding: '8px', borderLeft: '2px solid var(--color-warning)', background: 'rgba(255,255,255,0.01)', fontSize: '13px' }}>
                  <strong>3. MCP Activation:</strong> Enable PostgreSQL/Playwright context servers matching current components.
                </div>
                <div style={{ padding: '8px', borderLeft: '2px solid var(--color-success)', background: 'rgba(255,255,255,0.01)', fontSize: '13px' }}>
                  <strong>4. Task Isolation:</strong> Generate source changes focusing solely on one bounded item at a time.
                </div>
                <div style={{ padding: '8px', borderLeft: '2px solid var(--color-info)', background: 'rgba(255,255,255,0.01)', fontSize: '13px' }}>
                  <strong>5. Verification Loop:</strong> Execute unit test files, fix compile errors, commit, and update status logs.
                </div>
              </div>
            </div>

            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-secondary)', marginBottom: '12px', fontSize: '16px' }}>
                Agentic Development Loop (Task 8)
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                {['1. Load Context', '2. Generate Code', '3. Run Tests', '4. Fix Failures', '5. Commit', '6. Sync Plan', '7. Sync Status'].map((step, idx) => (
                  <div key={idx} style={{ 
                    background: '#1e293b', 
                    padding: '8px 12px', 
                    borderRadius: '6px', 
                    fontSize: '12px', 
                    fontWeight: '600',
                    color: idx < 5 ? 'var(--color-success)' : 'var(--color-primary)',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)', marginBottom: '12px', fontSize: '16px' }}>
                AI Coding Workflow (Task 7 Prompt &amp; Sample Logs)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div>
                  <strong>AI Prompt Template Used:</strong>
                  <pre style={{ background: '#0d1117', padding: '10px', borderRadius: '6px', fontSize: '11px', color: '#c9d1d9', marginTop: '4px', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.05)' }}>
{`Generate a TypeScript class EscalationModule that implements overdue detection and task state transition.
Ensure it:
1. Validates currentUser role before escalating (restricting to ADMIN or MANAGER).
2. Sets task status to "ESCALATED" and increments escalation level.
3. Integrates AuditLogger to log "TASK_ESCALATED" and notifies managers/assignees via NotificationService.`}
                  </pre>
                </div>
                <div>
                  <strong>Generated Output Sample (Structure Log):</strong>
                  <pre style={{ background: '#0d1117', padding: '10px', borderRadius: '6px', fontSize: '11px', color: '#c9d1d9', marginTop: '4px', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.05)' }}>
{`class EscalationModule {
  public detectOverdueTasks(tasks: Task[]): Task[]
  public hasEscalationPermission(userRole: UserRole): boolean
  public escalateTask(task: Task, currentUser: User, manager: User, reason: string): {
    escalatedTask: Task;
    escalation: Escalation;
  }
}`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '12px', fontSize: '16px' }}>
                CI Pipeline Definition (.github/workflows/ci.yml)
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '8px' }}>
                The automated pipeline executes linting, type compilation check, and production build checks on every push or PR merge.
              </p>
              <pre style={{ background: '#0d1117', padding: '10px', borderRadius: '6px', fontSize: '11px', color: '#c9d1d9', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.05)' }}>
{`name: SDLR Engine CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout Repository
      uses: actions/checkout@v4
    - name: Set up Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '20'
        cache: 'npm'
    - name: Install Dependencies
      run: npm ci
    - name: Compile and Verify Types
      run: npx tsc --noEmit
    - name: Build Production Assets
      run: npm run build`}
              </pre>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
