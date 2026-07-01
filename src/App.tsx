import { useState, useEffect } from 'react';
import type { User, Task, AuditLog, Notification } from './types';
import { AuditLogger } from './services/auditLogger';
import { NotificationService } from './services/notificationService';
import { EscalationModule } from './services/escalationModule';
import { PrototypeSandbox } from './components/PrototypeSandbox';
import { SdlrAssignmentHub } from './components/SdlrAssignmentHub';
import { InteractiveCodeViewer } from './components/InteractiveCodeViewer';
import { CodeRabbitSim } from './components/CodeRabbitSim';
import { ProjectOverview } from './components/ProjectOverview';
import { PlanningFilesViewer } from './components/PlanningFilesViewer';

// 1. Initial Mock Data Setup
const mockUsers: User[] = [
  { id: 'user-admin', name: 'Nishikant Admin', role: 'ADMIN', email: 'admin@powerweave.com' },
  { id: 'user-manager-1', name: 'Sarah Manager', role: 'MANAGER', email: 'sarah.m@powerweave.com' },
  { id: 'user-dev-1', name: 'Alice Developer', role: 'DEVELOPER', email: 'alice.d@powerweave.com' },
  { id: 'user-dev-2', name: 'Bob Developer', role: 'DEVELOPER', email: 'bob.d@powerweave.com' },
];

const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Migrate legacy Auth module to OIDC provider',
    assigneeId: 'user-dev-1',
    managerId: 'user-manager-1',
    dueDate: '2026-06-15', // Overdue relative to current year 2026
    status: 'PENDING',
    priority: 'HIGH',
    escalationLevel: 0,
  },
  {
    id: 'task-2',
    title: 'Create audit trail tables and indexes in RDS PostgreSQL',
    assigneeId: 'user-dev-2',
    managerId: 'user-manager-1',
    dueDate: '2026-07-10', // Future
    status: 'PENDING',
    priority: 'MEDIUM',
    escalationLevel: 0,
  },
  {
    id: 'task-3',
    title: 'Configure Playwright environment wrappers for regression testing',
    assigneeId: 'user-dev-1',
    managerId: 'user-manager-1',
    dueDate: '2026-06-01', // Overdue, but COMPLETED
    status: 'COMPLETED',
    priority: 'LOW',
    escalationLevel: 0,
  },
];

// 2. Instantiate services
const audit = new AuditLogger();
const notification = new NotificationService();
const escalation = new EscalationModule(audit, notification);

// Seed initial system logs
audit.log('SYSTEM_STARTUP', 'Smart Task Escalation Engine service initialized.', 'System System');

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'planning-files' | 'sandbox' | 'sdlr' | 'code' | 'review'>('overview');
  
  // Selected user controls the active perspective/RBAC role
  const [selectedUserId, setSelectedUserId] = useState<string>(mockUsers[0].id);
  const [currentUser, setCurrentUser] = useState<User>(mockUsers[0]);
  
  // States synchronized across views
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [logs, setLogs] = useState<AuditLog[]>(audit.getLogs());
  const [notifications, setNotifications] = useState<Notification[]>(notification.getNotifications());

  useEffect(() => {
    const foundUser = mockUsers.find(u => u.id === selectedUserId);
    if (foundUser) {
      setCurrentUser(foundUser);
    }
  }, [selectedUserId]);

  const refreshLogsAndNotifs = () => {
    setLogs(audit.getLogs());
    setNotifications(notification.getNotifications());
  };

  const clearNotifications = () => {
    notification.clear();
    refreshLogsAndNotifs();
  };

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">🎛️</div>
            <div>
              <span className="sidebar-logo-text">SLA Powerweave</span>
              <span className="sidebar-logo-sub">SDLR Engine Dashboard</span>
            </div>
          </div>

          <ul className="sidebar-menu">
            <li 
              className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <span className="sidebar-item-icon">🎓</span>
              Project Overview
            </li>
            <li 
              className={`sidebar-item ${activeTab === 'planning-files' ? 'active' : ''}`}
              onClick={() => setActiveTab('planning-files')}
            >
              <span className="sidebar-item-icon">📋</span>
              Planning Files
            </li>
            <li 
              className={`sidebar-item ${activeTab === 'sandbox' ? 'active' : ''}`}
              onClick={() => setActiveTab('sandbox')}
            >
              <span className="sidebar-item-icon">🚀</span>
              Prototype Sandbox
            </li>
            <li 
              className={`sidebar-item ${activeTab === 'sdlr' ? 'active' : ''}`}
              onClick={() => setActiveTab('sdlr')}
            >
              <span className="sidebar-item-icon">📂</span>
              SDLR Assignment Hub
            </li>
            <li 
              className={`sidebar-item ${activeTab === 'code' ? 'active' : ''}`}
              onClick={() => setActiveTab('code')}
            >
              <span className="sidebar-item-icon">🧪</span>
              AAA Tests &amp; JSDoc
            </li>
            <li 
              className={`sidebar-item ${activeTab === 'review' ? 'active' : ''}`}
              onClick={() => setActiveTab('review')}
            >
              <span className="sidebar-item-icon">🤖</span>
              CodeRabbit PR Review
            </li>
          </ul>
        </div>

        <div className="sidebar-footer">
          <div>Powerweave Corp Engine v1.0</div>
          <div>Logged in as: <strong>{currentUser.name}</strong></div>
        </div>
      </aside>

      {/* MAIN VIEW AREA */}
      <main className="main-content">
        
        {/* TOP BAR */}
        <header className="top-bar">
          <h1 className="page-title">
            {activeTab === 'overview' && 'Project Overview & Guide'}
            {activeTab === 'planning-files' && 'Project Planning Artifacts'}
            {activeTab === 'sandbox' && 'Smart Task Escalation Engine'}
            {activeTab === 'sdlr' && 'SDLR Delivery Assignment'}
            {activeTab === 'code' && 'Code Quality & Testing'}
            {activeTab === 'review' && 'PR Code Review Sandbox'}
          </h1>

          <div className="user-badge-container">
            {/* RBAC Role Switcher */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Act as Role:</span>
              <select
                className="form-select"
                style={{ width: '180px', padding: '6px 10px', height: '34px', background: 'rgba(255,255,255,0.05)' }}
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
              >
                {mockUsers.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                ))}
              </select>
            </div>

            <div className="user-badge">
              <span className={`user-role-indicator ${currentUser.role.toLowerCase()}`} />
              <span>{currentUser.role} View</span>
            </div>
          </div>
        </header>

        {/* CONTAINER */}
         <div className="view-container">
          {activeTab === 'overview' && (
            <ProjectOverview />
          )}

          {activeTab === 'planning-files' && (
            <PlanningFilesViewer />
          )}

          {activeTab === 'sandbox' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <PrototypeSandbox 
                currentUser={currentUser}
                users={mockUsers}
                tasks={tasks}
                auditLogger={audit}
                notificationService={notification}
                escalationModule={escalation}
                onUpdateTasks={(updated) => {
                  setTasks(updated);
                  refreshLogsAndNotifs();
                }}
                onRefreshLogs={refreshLogsAndNotifs}
              />

              {/* Live Feeds (Audit Trail & Notifications) */}
              <div className="grid-2">
                {/* Audit Logs */}
                <div className="card" style={{ textAlign: 'left' }}>
                  <div className="card-header">
                    <h3 className="card-title">Immutable SLA Audit Log</h3>
                    <span className="badge badge-primary">Audited</span>
                  </div>
                  <div className="audit-list">
                    {logs.map((log) => (
                      <div key={log.id} className="audit-item escalated">
                        <div>
                          <strong style={{ color: 'var(--color-primary)' }}>{log.action}</strong>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>{log.details}</p>
                        </div>
                        <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--text-muted)' }}>
                          <div>By: {log.performedBy}</div>
                          <div>{log.timestamp.split('T')[1].substr(0, 8)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications */}
                <div className="card" style={{ textAlign: 'left' }}>
                  <div className="card-header">
                    <h3 className="card-title">Notification Queue Dispatch</h3>
                    <button onClick={clearNotifications} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '11px' }}>
                      Clear Queue
                    </button>
                  </div>
                  <div className="audit-list">
                    {notifications.length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No active notifications.</p>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className="audit-item notified">
                          <div>
                            <span className="badge badge-warning" style={{ fontSize: '9px', padding: '2px 6px', marginRight: '6px' }}>{notif.type}</span>
                            <span style={{ fontWeight: '500' }}>{notif.message}</span>
                          </div>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            Target ID: {notif.userId.substr(5)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sdlr' && (
            <SdlrAssignmentHub currentRole={currentUser.role} />
          )}

          {activeTab === 'code' && (
            <InteractiveCodeViewer />
          )}

          {activeTab === 'review' && (
            <CodeRabbitSim />
          )}
        </div>

      </main>
    </div>
  );
}

export default App;
