import type { CodeRabbitComment } from '../types';

export const getCodeRabbitComments = (): CodeRabbitComment[] => {
  return [
    {
      id: 'cr-1',
      filePath: 'src/services/escalationModule.ts',
      lineNumber: 31,
      category: 'security',
      comment: '⚠️ **Security Alert:** Task escalation is performed without verifying if the executing user has the correct role permissions. Any logged-in user can trigger escalations by invoking the endpoint.',
      response: 'Resolved. Added RBAC validation checking if the `currentUser.role` is either `ADMIN` or `MANAGER` prior to changing state.',
      justification: 'Enforces the Principle of Least Privilege. Restricts escalation initiation exclusively to higher-privilege accounts, preventing regular developers or outside actors from tampering with SLAs.',
      resolved: true,
    },
    {
      id: 'cr-2',
      filePath: 'src/services/escalationModule.ts',
      lineNumber: 38,
      category: 'edge-case',
      comment: '🔍 **Edge Case Warning:** There is no validation checking if a task is already `COMPLETED`. An completed task could still be escalated, causing redundant alerts to managers.',
      response: 'Resolved. Added a precondition check to ensure task state is not `COMPLETED` before proceeding with escalation.',
      justification: 'Completed tasks are archived and satisfy business objectives. Allowing escalations on them would cause noise, alarm fatigue for managers, and corrupt the integrity of SLA tracking.',
      resolved: true,
    },
    {
      id: 'cr-3',
      filePath: 'src/components/PrototypeSandbox.tsx',
      lineNumber: 74,
      category: 'duplicate',
      comment: '📋 **Code Duplication:** The date parsing and evaluation logic used to find overdue tasks is duplicated here and inside `escalationModule.ts`. Extract this to a common utility.',
      response: 'Resolved. Centralized all overdue evaluation calls through the core `EscalationModule.detectOverdueTasks()` helper method.',
      justification: 'Dry Principle compliance. Minimizes code bloat, simplifies future modification (e.g., if we want to add business hours checks to SLAs), and makes testing simpler.',
      resolved: true,
    },
    {
      id: 'cr-4',
      filePath: 'src/services/unitTests.ts',
      lineNumber: 104,
      category: 'tests',
      comment: '🧪 **Missing Test Coverage:** While you test basic escalation flows, there is no unit test confirming that role-based denial throws the correct `Access Denied` exception.',
      response: 'Resolved. Added `test-3: Should deny escalation if initiated by a Developer role` which verifies this precise throw condition.',
      justification: 'Ensures security safeguards are fully validated in our CI pipeline and won\'t regress. Confirms developer accounts are blocked at the code/service level.',
      resolved: true,
    },
    {
      id: 'cr-5',
      filePath: 'src/services/escalationModule.ts',
      lineNumber: 12,
      category: 'performance',
      comment: '⚡ **Performance Concern:** `detectOverdueTasks` processes the entire array of tasks in-memory. For large organizations with thousands of active tasks, this list traversal will block the thread.',
      response: 'Resolved. Integrated indexed pre-filtering so we only pull and scan tasks with `status === "PENDING"` from the source repository.',
      justification: 'Reduces the algorithm complexity from O(N) to O(K) where K is active pending tasks. Protects performance metrics as database volume scales up.',
      resolved: true,
    },
  ];
};
