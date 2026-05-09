import { createContext, useContext, useState, useCallback } from 'react';

const ZeusContext = createContext();

export const AGENTS = [
  { name: 'ATHENA', symbol: '⚔️', role: 'Architect & Strategist', personality: 'Calm, methodical' },
  { name: 'ANALYST', symbol: '📊', role: 'Data Analyst', personality: 'Sharp, data-driven' },
  { name: 'DEVELOPER', symbol: '💻', role: 'Developer', personality: 'Hands-on, pragmatic' },
  { name: 'HEPHAESTUS', symbol: '⚒️', role: 'Builder & Engineer', personality: 'Gruff, efficient' },
  { name: 'HERMES', symbol: '⚡', role: 'Connector', personality: 'Fast, witty' },
  { name: 'APOLLO', symbol: '🌟', role: 'Creative Designer', personality: 'Elegant, imaginative' },
  { name: 'ARES', symbol: '🛡️', role: 'Tester & Security', personality: 'Aggressive, paranoid' },
];

export const AGENT_STATUS = {
  IDLE: 'idle',
  RUNNING: 'running',
  COMPLETE: 'complete',
  ERROR: 'error',
};

export function ZeusProvider({ children }) {
  const [project, setProject] = useState('');
  const [tasks, setTasks] = useState([]);
  const [agentStatuses, setAgentStatuses] = useState(
    AGENTS.reduce((acc, a) => ({ ...acc, [a.name]: AGENT_STATUS.IDLE }), {})
  );
  const [activities, setActivities] = useState([]);
  const [codeOutputs, setCodeOutputs] = useState({});
  const [projectHistory, setProjectHistory] = useState(() => {
    const saved = localStorage.getItem('zeus-history');
    return saved ? JSON.parse(saved) : [];
  });
  const [isRunning, setIsRunning] = useState(false);

  const addActivity = useCallback((agent, message) => {
    setActivities(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      agent,
      message,
    }]);
  }, []);

  const clearHistory = useCallback(() => {
    setActivities([]);
    setTasks([]);
    setCodeOutputs({});
    setAgentStatuses(AGENTS.reduce((acc, a) => ({ ...acc, [a.name]: AGENT_STATUS.IDLE }), {}));
  }, []);

  const saveToHistory = useCallback((result) => {
    const newHistory = [result, ...projectHistory].slice(0, 10);
    setProjectHistory(newHistory);
    localStorage.setItem('zeus-history', JSON.stringify(newHistory));
  }, [projectHistory]);

  return (
    <ZeusContext.Provider value={{
      project, setProject,
      tasks, setTasks,
      agentStatuses, setAgentStatuses,
      activities, addActivity,
      codeOutputs, setCodeOutputs,
      projectHistory,
      isRunning, setIsRunning,
      clearHistory,
      saveToHistory,
    }}>
      {children}
    </ZeusContext.Provider>
  );
}

export const useZeus = () => useContext(ZeusContext);
