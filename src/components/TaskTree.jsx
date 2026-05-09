import { useZeus, AGENTS } from '../context/ZeusContext';
import { CheckCircle, Circle, Loader } from 'lucide-react';

export default function TaskTree() {
  const { tasks } = useZeus();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'complete':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'running':
        return <Loader size={16} className="text-cyan-400 animate-spin" />;
      default:
        return <Circle size={16} className="text-gray-500" />;
    }
  };

  const getAgentSymbol = (agentName) => {
    const agent = AGENTS.find(a => a.name === agentName);
    return agent ? agent.symbol : '❓';
  };

  return (
    <div className="card p-4">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📋</span> Task Tree
      </h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No tasks yet. Submit a project to see the task tree.</p>
      ) : (
        <div className="space-y-2">
          {tasks.map((task, idx) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                task.status === 'complete' ? 'bg-green-500/10' :
                task.status === 'running' ? 'bg-cyan-500/10' : 'bg-white/5'
              }`}
            >
              <span className="text-gray-500 font-mono text-sm w-6">{task.id}.</span>
              <span className="text-lg">{getAgentSymbol(task.agent)}</span>
              <span className="flex-1 text-gray-300">{task.description}</span>
              {getStatusIcon(task.status)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
