import React from 'react';

export const ProjectOverview: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>

      {/* Welcome Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', fontSize: '24px', marginBottom: '8px' }}>
          ⚙️ Project Overview
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: '1.6' }}>
          Welcome! This application is designed to demonstrate how to build modern, secure, and AI-assisted cloud services.
          Below, we break down the entire assignment, the **SDLR (Software Development Lifecycle Rituals)** framework, and how our code operates in simple terms.
        </p>
      </div>

      {/* The Core Business Scenario */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '12px', fontSize: '17px' }}>
            💼 The Scenario: Smart Task Escalation
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: '1.6' }}>
            Imagine a company where tasks are assigned to engineers. When an engineer misses a deadline (breaches their SLA), the task must not stagnate.
            Our engine solves this by:
          </p>
          <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '20px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>🕵️ **Detecting overdue tasks** automatically using a cron runner.</li>
            <li>📈 **Escalating tasks** by increasing priority and routing them to managers.</li>
            <li>🔔 **Notifying managers** immediately while warning assignees.</li>
            <li>🔒 **Verifying permissions** so regular developers cannot override escalations.</li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-secondary)', marginBottom: '12px', fontSize: '17px' }}>
            ⚙️ Understanding the SDLR Phases
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: '1.6' }}>
            This project follows the **SDLR** engineering workflow, structured into three parts:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px', fontSize: '12px' }}>
            <div style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', borderLeft: '3px solid var(--color-primary)' }}>
              <strong>Phase 5: Architecture &amp; Planning</strong> - Designing the system diagrams, schemas, and setting up `PLAN.md` before coding.
            </div>
            <div style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
              <strong>Phase 6: Agentic Code &amp; AAA Testing</strong> - Writing code with AI assistance, documenting it clearly, and verifying it using Arrange-Act-Assert.
            </div>
            <div style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', borderLeft: '3px solid var(--color-success)' }}>
              <strong>Phase 7: Code Review &amp; CI/CD</strong> - Reviewing code using lint/build bots (CodeRabbit) and executing automated builds in CI pipelines.
            </div>
          </div>
        </div>
      </div>

      {/* Codebase File Map */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '14px', fontSize: '18px' }}>
          📂 Codebase Map: Where do I look?
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '14px' }}>
            <strong style={{ color: 'var(--color-primary)', fontSize: '14px', display: 'block', marginBottom: '6px' }}>Data Models &amp; Logs</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12.5px', lineHeight: '1.5' }}>
              - `types.ts`: Defines what a User, Task, and Escalation look like.<br />
              - `auditLogger.ts`: Registers a permanent audit trail of every SLA breach.
            </p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '14px' }}>
            <strong style={{ color: 'var(--color-secondary)', fontSize: '14px', display: 'block', marginBottom: '6px' }}>The SLA Core Engine</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12.5px', lineHeight: '1.5' }}>
              - `escalationModule.ts`: The main brain. Contains checks for due dates and guards permissions.<br />
              - `notificationService.ts`: Places alert messages into a queue.
            </p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '14px' }}>
            <strong style={{ color: 'var(--color-success)', fontSize: '14px', display: 'block', marginBottom: '6px' }}>Verification &amp; CI/CD</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12.5px', lineHeight: '1.5' }}>
              - `unitTests.ts`: Verifies engine functions mathematically.<br />
              - `ci.yml`: Tells GitHub to run builds automatically on pushes.
            </p>
          </div>

        </div>
      </div>

      {/* How to use the sandbox */}
      <div className="card" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-warning)', marginBottom: '14px', fontSize: '18px' }}>
          🎮 Try the Simulation: Step-by-Step Tutorial
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>

          <div style={{ background: '#0f172a', padding: '14px', borderRadius: '8px', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '10px', right: '12px', color: 'var(--color-primary)', fontWeight: 'bold', fontSize: '16px' }}>1</span>
            <strong style={{ color: '#ffffff', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Act as Developer</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.4' }}>
              Select **Alice Developer** in the top bar. Fill in task title, set SLA status to **"3 Days Ago"**, and click **Create**.
            </p>
          </div>

          <div style={{ background: '#0f172a', padding: '14px', borderRadius: '8px', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '10px', right: '12px', color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '16px' }}>2</span>
            <strong style={{ color: '#ffffff', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Run Automated Scan</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.4' }}>
              Click the **Run SLA Cron Scan** button. The engine automatically flags the task, changes status to **ESCALATED**, and notifies the manager.
            </p>
          </div>

          <div style={{ background: '#0f172a', padding: '14px', borderRadius: '8px', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '10px', right: '12px', color: 'var(--color-warning)', fontWeight: 'bold', fontSize: '16px' }}>3</span>
            <strong style={{ color: '#ffffff', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Inspect Audits &amp; Logs</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.4' }}>
              Look at the bottom feeds. You will see an immutable log entry with details and the target recipient notifications queue populated.
            </p>
          </div>

          <div style={{ background: '#0f172a', padding: '14px', borderRadius: '8px', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '10px', right: '12px', color: 'var(--color-success)', fontWeight: 'bold', fontSize: '16px' }}>4</span>
            <strong style={{ color: '#ffffff', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Test Permissions (RBAC)</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.4' }}>
              Try manual escalation while acting as a **Developer**. The system will block you and print an **Access Denied** message in the logger!
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
