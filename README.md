# Smart Task Escalation Engine

This repository contains the deliverables and implementation for the SDLR Practical Assignment (Phases 5-7), representing the **Smart Task Escalation Engine** at Powerweave Corp.

## Capability Overview

The Smart Task Escalation Engine autonomously monitors SLA deadlines for pending tasks, automatically escalates overdue items to their respective managers, sends notification dispatches, and logs immutable system trails. It is designed to ensure strict SLA compliance while reducing manual oversight.

## Business Objective

1. **Minimize Task Stagnation**: Automate the process of notifying and escalating tasks that breach SLA limits to reduce task completion delays by 40%.
2. **Increase Accountability**: Establish an immutable audit logging service to trace ownership of escalations.
3. **Low Manager Overhead**: Free up management capacity by automatically rerouting overdue items.

## Setup Instructions

To get started with the project, make sure Node.js and npm are installed on your machine.

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Build for production**:
   ```bash
   npm run build
   ```
3. **Start development server**:
   ```bash
   npm run dev
   ```

## Dependencies

- **Framework**: React v18 & Next.js v14
- **Language**: TypeScript v5 (Strict Mode)
- **Database**: PostgreSQL (Prisma Client wrapper)
- **SLA Cron**: Node-cron (Mock runner inside standard browser context)

## Quickstart Guide

1. Launch the development server (`npm run dev`).
2. Open your local browser to access the dashboard.
3. Use the top bar to switch roles (Admin, Manager, Developer) to inspect the Role-Based Access Controls (RBAC) in action.
4. Click **Create Mock Task** to add tasks with different due dates.
5. Trigger **Run SLA Cron Scan** to execute the automatic detection of overdue tasks and see them escalate in real-time.
