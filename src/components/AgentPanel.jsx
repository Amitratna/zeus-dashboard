import { useZeus, AGENTS } from '../context/ZeusContext';
import AgentCard from './AgentCard';

export default function AgentPanel() {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>👥</span> Agent Workforce
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {AGENTS.map(agent => (
          <AgentCard key={agent.name} agentName={agent.name} />
        ))}
      </div>
    </div>
  );
}
