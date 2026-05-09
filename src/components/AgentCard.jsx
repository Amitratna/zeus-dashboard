import { useZeus, AGENTS, AGENT_STATUS } from '../context/ZeusContext';
import { motion } from 'framer-motion';

export default function AgentCard({ agentName }) {
  const { agentStatuses } = useZeus();
  const agent = AGENTS.find(a => a.name === agentName);
  const status = agentStatuses[agentName] || AGENT_STATUS.IDLE;

  const statusColors = {
    idle: 'bg-gray-600',
    running: 'bg-cyan-400 animate-pulse',
    complete: 'bg-green-500',
    error: 'bg-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 text-center cursor-pointer hover:border-cyan-400"
    >
      <div className="text-3xl mb-2">{agent.symbol}</div>
      <div className="font-bold text-white">{agent.name}</div>
      <div className="text-sm text-gray-400 mb-2">{agent.role}</div>
      <div className="flex items-center justify-center gap-2">
        <div className={`w-3 h-3 rounded-full ${statusColors[status]}`}></div>
        <span className="text-xs capitalize text-gray-500">{status}</span>
      </div>
    </motion.div>
  );
}
