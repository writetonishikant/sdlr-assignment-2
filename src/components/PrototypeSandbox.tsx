import React, { useState } from 'react';
import type { Task, User } from '../types';
import { EscalationModule } from '../services/escalationModule';
import { AuditLogger } from '../services/auditLogger';
import { NotificationService } from '../services/notificationService';

interface PrototypeSandboxProps {
  currentUser: User;
  users: User[];
  tasks: Task[];
  auditLogger: AuditLogger;
  notificationService: NotificationService;
  escalationModule: EscalationModule;
  onUpdateTasks: (tasks: Task[]) => void;
  onRefreshLogs: () => void;
}

export const PrototypeSandbox: React.FC<PrototypeSandboxProps> = ({
  currentUser,
  users,
  tasks,
  auditLogger,
  notificationService,
  escalationModule,
  onUpdateTasks,
  onRefreshLogs,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newAssigneeId, setNewAssigneeId] = useState(users[0]?.id || '');
  const [newManagerId, setNewManagerId] = useState(users.find((u) => u.role === 'MANAGER')?.id || '');
  const [newDueDateOffset, setNewDueDateOffset] = useState<'overdue' | 'future'>('future');
  const [newPriority, setNewPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [escalationReason, setEscalationReason] = useState('');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    // Calculate due date
    const dueDate = new Date();
    if (newDueDateOffset === 'overdue') {
      dueDate.setDate(dueDate.getDate() - 3); // 3 days ago
    } else {
      dueDate.setDate(dueDate.getDate() + 5); // 5 days from now
    }

    const newTask: Task = {
      id: `task-${Math.random().toString(36).substr(2, 9)}`,
      title: newTaskTitle,
      assigneeId: newAssigneeId,
      managerId: newManagerId,
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'PENDING',
      priority: newPriority,
      escalationLevel: 0,
    };

    onUpdateTasks([...tasks, newTask]);
    auditLogger.log(
      'TASK_CREATED',
      `Task "${newTask.title}" created. Due: ${newTask.dueDate}. Assignee: ${users.find(u => u.id === newAssigneeId)?.name}`,
      currentUser.name
    );
    notificationService.notify(newAssigneeId, `New task assigned: "${newTask.title}".`, 'INFO');
    
    setNewTaskTitle('');
    onRefreshLogs();
  };

  const handleCronScan = () => {
    // Detect overdue tasks
    const overdueTasks = escalationModule.detectOverdueTasks(tasks);
    if (overdueTasks.length === 0) {
      alert('No overdue pending tasks detected.');
      return;
    }

    let updatedTasks = [...tasks];
    
    // Automatically escalate all overdue tasks
    const systemUser: User = { id: 'SYSTEM', name: 'SLA Engine Cron Job', role: 'ADMIN', email: 'system@powerweave.com' };
    
    overdueTasks.forEach((overdueTask) => {
      try {
        const manager = users.find((u) => u.id === overdueTask.managerId) || users[1];
        const { escalatedTask } = escalationModule.escalateTask(
          overdueTask,
          systemUser,
          manager,
          'SLA breached: Automated cron detection'
        );
        
        updatedTasks = updatedTasks.map((t) => (t.id === overdueTask.id ? escalatedTask : t));
      } catch (err: any) {
        console.error(err.message);
      }
    });

    onUpdateTasks(updatedTasks);
    onRefreshLogs();
    alert(`Automated SLA scan completed. Escalated ${overdueTasks.length} overdue task(s).`);
  };

  const handleManualEscalate = () => {
    if (!selectedTaskId) {
      alert('Please select a task to escalate.');
      return;
    }
    const task = tasks.find((t) => t.id === selectedTaskId);
    if (!task) return;

    try {
      const manager = users.find((u) => u.id === task.managerId) || users.find(u => u.role === 'MANAGER') || users[0];
      const { escalatedTask } = escalationModule.escalateTask(
        task,
        currentUser,
        manager,
        escalationReason || 'Manual escalation triggered by authority'
      );

      const updated = tasks.map((t) => (t.id === task.id ? escalatedTask : t));
      onUpdateTasks(updated);
      setEscalationReason('');
      setSelectedTaskId('');
      onRefreshLogs();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleCompleteTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const updated = tasks.map((t) =>
      t.id === taskId ? { ...t, status: 'COMPLETED' as const } : t
    );
    onUpdateTasks(updated);
    auditLogger.log(
      'TASK_COMPLETED',
      `Task "${task.title}" marked as completed. SLA met.`,
      currentUser.name
    );
    notificationService.notify(task.managerId, `Task completed: "${task.title}".`, 'INFO');
    onRefreshLogs();
  };

  const getAssigneeName = (id: string) => users.find((u) => u.id === id)?.name || 'Unknown';

  const getStatusBadge = (status: Task['status']) => {
    switch (status) {
      case 'COMPLETED':
        return <span className="badge badge-success">Completed</span>;
      case 'OVERDUE':
        return <span className="badge badge-danger">Overdue</span>;
      case 'ESCALATED':
        return <span className="badge badge-warning">Escalated</span>;
      default:
        return <span className="badge badge-primary">Pending</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Simulation Controls Panel */}
      <div className="grid-2">
        {/* Create Task Form */}
        <div className="card" style={{ textAlign: 'left' }}>
          <h3 className="card-title" style={{ marginBottom: '14px', color: 'var(--color-primary)' }}>1. Create Mock Task</h3>
          <form onSubmit={handleCreateTask}>
            <div className="form-group">
              <label className="form-label">Task Title</label>
              <input
                type="text"
                placeholder="e.g. Implement OIDC Login Flows"
                className="form-input"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                required
              />
            </div>
            
            <div className="grid-2" style={{ gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Assignee (Developer)</label>
                <select
                  className="form-select"
                  value={newAssigneeId}
                  onChange={(e) => setNewAssigneeId(e.target.value)}
                >
                  {users.filter(u => u.role === 'DEVELOPER').map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Escalation Target (Manager)</label>
                <select
                  className="form-select"
                  value={newManagerId}
                  onChange={(e) => setNewManagerId(e.target.value)}
                >
                  {users.filter(u => u.role === 'MANAGER').map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-3" style={{ gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">SLA Timeline</label>
                <select
                  className="form-select"
                  value={newDueDateOffset}
                  onChange={(e) => setNewDueDateOffset(e.target.value as any)}
                >
                  <option value="future">In 5 Days (Valid)</option>
                  <option value="overdue">3 Days Ago (Overdue)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '40px' }}>
                  ➕ Create
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* State triggers */}
        <div className="card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyItems: 'stretch' }}>
          <h3 className="card-title" style={{ marginBottom: '14px', color: 'var(--color-secondary)' }}>2. Engine Core Actions</h3>
          
          <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
            {/* Automatic scan */}
            <div style={{ padding: '14px', background: 'rgba(255, 255, 255, 0.02)', border: '1px dashed var(--border-color)', borderRadius: '10px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                <strong>Automated Overdue Check:</strong> Scans database tasks and escalates overdue ones autonomously.
              </p>
              <button onClick={handleCronScan} className="btn btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, var(--color-secondary), var(--color-accent))' }}>
                ⏱️ Run SLA Cron Scan
              </button>
            </div>

            {/* Manual Escalate */}
            <div style={{ padding: '14px', background: 'rgba(255, 255, 255, 0.02)', border: '1px dashed var(--border-color)', borderRadius: '10px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                <strong>Manual Escalation:</strong> Manually route tasks. (Requires Admin or Manager permission)
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <select
                  className="form-select"
                  style={{ flexGrow: 1 }}
                  value={selectedTaskId}
                  onChange={(e) => setSelectedTaskId(e.target.value)}
                >
                  <option value="">Select task...</option>
                  {tasks.filter(t => t.status !== 'COMPLETED').map((t) => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Reason..."
                  className="form-input"
                  style={{ width: '40%' }}
                  value={escalationReason}
                  onChange={(e) => setEscalationReason(e.target.value)}
                />
                <button onClick={handleManualEscalate} className="btn btn-danger">
                  Escalate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task List Grid */}
      <div className="card" style={{ textAlign: 'left' }}>
        <div className="card-header">
          <h3 className="card-title">Database Task Models</h3>
          <span className="badge badge-success">Active Storage</span>
        </div>
        
        {tasks.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '30px' }}>
            No tasks registered in memory database. Create a task above to start.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Task Title</th>
                  <th>Assignee</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Escalation Level</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} style={{ 
                    borderLeft: task.status === 'ESCALATED' ? '3px solid var(--color-warning)' : 'none',
                    opacity: task.status === 'COMPLETED' ? 0.7 : 1
                  }}>
                    <td style={{ fontWeight: '500' }}>{task.title}</td>
                    <td>{getAssigneeName(task.assigneeId)}</td>
                    <td style={{ 
                      color: new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED' ? 'var(--color-danger)' : 'inherit',
                      fontWeight: new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED' ? '600' : 'normal'
                    }}>
                      {task.dueDate} {new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED' ? '(Overdue)' : ''}
                    </td>
                    <td>
                      <span className={`badge ${
                        task.priority === 'HIGH' ? 'badge-danger' : task.priority === 'MEDIUM' ? 'badge-warning' : 'badge-primary'
                      }`}>{task.priority}</span>
                    </td>
                    <td>{getStatusBadge(task.status)}</td>
                    <td style={{ fontWeight: 'bold', paddingLeft: '40px' }}>{task.escalationLevel}</td>
                    <td>
                      {task.status !== 'COMPLETED' && (
                        <button 
                          onClick={() => handleCompleteTask(task.id)}
                          className="btn btn-secondary"
                          style={{ padding: '4px 8px', fontSize: '12px' }}
                        >
                          ✓ Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
