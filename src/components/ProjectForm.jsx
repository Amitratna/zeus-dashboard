import { useState } from 'react';
import { useZeus, AGENTS } from '../context/ZeusContext';
import { Play, RotateCcw } from 'lucide-react';

export default function ProjectForm() {
  const { project, setProject, tasks, setTasks, setAgentStatuses, addActivity, setIsRunning, isRunning, clearHistory } = useZeus();

  const generateTasks = (request) => {
    const requestLower = request.toLowerCase();
    const taskList = [];
    
    taskList.push({ id: 1, agent: 'ATHENA', description: 'Analyze project requirements', status: 'pending' });
    
    if (requestLower.includes('data') || requestLower.includes('market') || requestLower.includes('analytics')) {
      taskList.push({ id: 2, agent: 'ANALYST', description: 'Research and create projections', status: 'pending' });
    }
    
    if (requestLower.includes('api') || requestLower.includes('backend') || requestLower.includes('build')) {
      taskList.push({ id: taskList.length + 1, agent: 'HEPHAESTUS', description: 'Build backend API', status: 'pending' });
      taskList.push({ id: taskList.length + 1, agent: 'DEVELOPER', description: 'Implement features', status: 'pending' });
    }
    
    if (requestLower.includes('ui') || requestLower.includes('web') || requestLower.includes('design') || requestLower.includes('dashboard')) {
      taskList.push({ id: taskList.length + 1, agent: 'APOLLO', description: 'Design user interface', status: 'pending' });
    }
    
    if (requestLower.includes('integrat') || requestLower.includes('connect')) {
      taskList.push({ id: taskList.length + 1, agent: 'HERMES', description: 'Integrate external services', status: 'pending' });
    }
    
    taskList.push({ id: taskList.length + 1, agent: 'ARES', description: 'Test and security audit', status: 'pending' });
    
    return taskList;
  };

  const executeProject = async () => {
    if (!project.trim() || isRunning) return;
    
    clearHistory();
    setIsRunning(true);
    
    const taskList = generateTasks(project);
    setTasks(taskList);
    
    // Simulate Zeus workflow
    const agentOrder = ['ATHENA', 'ANALYST', 'HEPHAESTUS', 'DEVELOPER', 'HERMES', 'APOLLO', 'ARES'];
    
    for (const agentName of agentOrder) {
      const task = taskList.find(t => t.agent === agentName);
      if (!task) continue;
      
      // Update status to running
      setAgentStatuses(prev => ({ ...prev, [agentName]: 'running' }));
      addActivity(AGENTS.find(a => a.name === agentName), `Starting ${task.description}...`);
      
      // Simulate work
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update status to complete
      setAgentStatuses(prev => ({ ...prev, [agentName]: 'complete' }));
      addActivity(AGENTS.find(a => a.name === agentName), `Completed: ${task.description}`);
      
      task.status = 'complete';
      setTasks([...taskList]);
    }
    
    addActivity(AGENTS[0], 'Project complete! All systems operational.');
    setIsRunning(false);
  };

  return (
    <div className="card p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📝</span> New Project
      </h2>
      <div className="flex gap-4">
        <input
          type="text"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder="Enter your project goal... (e.g., 'Build a task API with dashboard')"
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
          onKeyDown={(e) => e.key === 'Enter' && executeProject()}
        />
        <button
          onClick={executeProject}
          disabled={!project.trim() || isRunning}
          className="gradient-bg px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play size={20} />
          {isRunning ? 'Running...' : 'Execute'}
        </button>
        <button
          onClick={clearHistory}
          className="bg-white/10 px-4 py-3 rounded-lg hover:bg-white/20"
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </div>
  );
}
