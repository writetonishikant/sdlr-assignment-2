import React, { useState } from 'react';
import { getUnitTests } from '../services/unitTests';
import type { TestCase } from '../services/unitTests';

export const InteractiveCodeViewer: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'tests' | 'docs'>('tests');
  const [tests] = useState<TestCase[]>(getUnitTests());
  const [testResults, setTestResults] = useState<Record<string, { passed: boolean; error?: string; running?: boolean; time?: number }>>({});
  const [runningAll, setRunningAll] = useState(false);
  const [selectedTestId, setSelectedTestId] = useState<string>('test-1');

  const runAllTests = async () => {
    setRunningAll(true);
    
    for (const test of tests) {
      // mark test as running
      setTestResults(prev => ({
        ...prev,
        [test.id]: { passed: false, running: true }
      }));
      
      await new Promise(r => setTimeout(r, 200)); // micro-animation delay
      
      const startTime = performance.now();
      const res = test.run();
      const endTime = performance.now();
      
      setTestResults(prev => ({
        ...prev,
        [test.id]: {
          passed: res.passed,
          error: res.error,
          running: false,
          time: Math.round(endTime - startTime)
        }
      }));
    }
    setRunningAll(false);
  };

  const selectedTest = tests.find(t => t.id === selectedTestId);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Interactive Code &amp; Test Suite</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
            Verify implementation patterns (Arrange-Act-Assert) and inline documentation standards.
          </p>
        </div>
        <span className="badge badge-success">Task 9 &amp; 10 Verification</span>
      </div>

      <div className="tab-row">
        <button 
          className={`tab-btn ${activeSubTab === 'tests' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('tests')}
        >
          🧪 Task 9: AAA Unit Tests
        </button>
        <button 
          className={`tab-btn ${activeSubTab === 'docs' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('docs')}
        >
          📝 Task 10: Inline Documentation
        </button>
      </div>

      {activeSubTab === 'tests' && (
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', textAlign: 'left' }}>
          {/* Test List Panel */}
          <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <strong style={{ fontSize: '14px', color: '#ffffff' }}>Test Cases</strong>
              <button 
                onClick={runAllTests} 
                className="btn btn-primary" 
                style={{ padding: '6px 12px', fontSize: '12px' }}
                disabled={runningAll}
              >
                {runningAll ? 'Running...' : 'Run All Tests'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {tests.map((test) => {
                const res = testResults[test.id];
                return (
                  <div 
                    key={test.id}
                    onClick={() => setSelectedTestId(test.id)}
                    style={{
                      background: selectedTestId === test.id ? 'rgba(99, 102, 241, 0.12)' : 'rgba(0,0,0,0.2)',
                      border: `1px solid ${selectedTestId === test.id ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)'}`,
                      padding: '10px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold' }}>{test.group}</span>
                      {res?.running && <span className="user-role-indicator manager" style={{ width: '6px', height: '6px' }} />}
                      {res && !res.running && res.passed && <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>✓ Passed</span>}
                      {res && !res.running && !res.passed && <span style={{ color: 'var(--color-danger)', fontWeight: 'bold' }}>✗ Failed</span>}
                    </div>
                    <div style={{ fontWeight: '500', color: selectedTestId === test.id ? '#ffffff' : 'var(--text-secondary)', marginTop: '4px' }}>
                      {test.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Code Viewer Panel */}
          {selectedTest && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', padding: '16px' }}>
                <h4 style={{ color: '#ffffff', fontSize: '15px', fontFamily: 'var(--font-heading)' }}>
                  {selectedTest.name}
                </h4>
                <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  <span>Group: <strong>{selectedTest.group}</strong></span>
                  {testResults[selectedTest.id]?.time !== undefined && (
                    <span>Time: <strong style={{ color: 'var(--color-success)' }}>{testResults[selectedTest.id].time}ms</strong></span>
                  )}
                </div>
              </div>

              <div className="code-container" style={{ margin: 0 }}>
                <div className="code-header">
                  <span>Arrange</span>
                  <span style={{ color: 'var(--color-primary)' }}>1. Set up inputs</span>
                </div>
                <pre className="code-pre">{selectedTest.arrangeCode}</pre>
              </div>

              <div className="code-container" style={{ margin: 0 }}>
                <div className="code-header">
                  <span>Act</span>
                  <span style={{ color: 'var(--color-secondary)' }}>2. Perform target operation</span>
                </div>
                <pre className="code-pre">{selectedTest.actCode}</pre>
              </div>

              <div className="code-container" style={{ margin: 0 }}>
                <div className="code-header">
                  <span>Assert</span>
                  <span style={{ color: 'var(--color-success)' }}>3. Validate expected outputs</span>
                </div>
                <pre className="code-pre">{selectedTest.assertCode}</pre>
              </div>

              {testResults[selectedTest.id]?.error && (
                <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid var(--color-danger)', borderRadius: '8px', padding: '12px', color: '#f87171', fontSize: '13px' }}>
                  <strong>Assertion Failure:</strong> {testResults[selectedTest.id].error}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'docs' && (
        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ color: '#ffffff', fontFamily: 'var(--font-heading)', fontSize: '16px', marginBottom: '8px' }}>
              Why does Inline Documentation matter to AI-Assisted Workflows?
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: '1.6' }}>
              In AI-augmented codebases, code documentation acts as the primary API reference loaded by agentic LLMs when planning code modifications.
              Vague or missing documentation forces the agent to guess types or business rule boundaries, resulting in compilation failures or logical loops.
              Conversely, structured JS/TS Doc commentary enables instant context-mapping.
            </p>
          </div>

          <div className="grid-2">
            {/* Poor example */}
            <div>
              <strong style={{ color: 'var(--color-danger)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>❌ Poorly Documented Code (guessed logic)</strong>
              <div className="code-container" style={{ margin: 0 }}>
                <div className="code-header">
                  <span>escalationModule.ts</span>
                </div>
                <pre className="code-pre">
{`// escalates task
function runEscalation(t: any, user: any) {
  t.status = 'ESCALATED';
  t.level++;
  save(t);
  notify(t.managerId);
}`}
                </pre>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '8px', lineHeight: '1.4' }}>
                <strong>Issues:</strong> No type definitions (`any` everywhere), does not document that it triggers notifications or check RBAC constraints, lacks validation descriptions.
              </p>
            </div>

            {/* Well documented example */}
            <div>
              <strong style={{ color: 'var(--color-success)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>✓ Well Documented Code (compliant with standards)</strong>
              <div className="code-container" style={{ margin: 0 }}>
                <div className="code-header">
                  <span>escalationModule.ts</span>
                </div>
                <pre className="code-pre">
{`/**
 * Escalates a pending task to its assigned manager.
 * 
 * @param {Task} task - The task record containing status and deadlines.
 * @param {User} currentUser - The user requesting escalation (role must be ADMIN/MANAGER).
 * @param {User} manager - The manager receiving the escalation ticket.
 * @param {string} reason - Detailed text rationale for SLA compliance audit.
 * @throws {Error} Access Denied - If the initiating user role lacks permissions.
 * @returns {{ escalatedTask: Task, escalation: Escalation }} Holds updated records.
 */
public escalateTask(
  task: Task, 
  currentUser: User, 
  manager: User, 
  reason: string
): { escalatedTask: Task; escalation: Escalation }`}
                </pre>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '8px', lineHeight: '1.4' }}>
                <strong>Benefits:</strong> Types are explicit, parameter descriptions specify structural properties, explains exactly which exceptions (`Error`) can be thrown, and detail role conditions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
