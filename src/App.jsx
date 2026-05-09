import { useState } from 'react';
import { ZeusProvider } from './context/ZeusContext';
import Navbar from './components/Navbar';
import ProjectForm from './components/ProjectForm';
import AgentPanel from './components/AgentPanel';
import TaskTree from './components/TaskTree';
import ActivityFeed from './components/ActivityFeed';
import CodePreview from './components/CodePreview';

function Dashboard({ onShowHistory }) {
  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <Navbar onShowHistory={onShowHistory} />
      <ProjectForm />
      <AgentPanel />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskTree />
        <ActivityFeed />
      </div>
      <div className="mt-6">
        <CodePreview />
      </div>
    </div>
  );
}

function HistoryPanel({ onClose, history }) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a2e] border border-white/20 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Project History</h2>
          <button onClick={onClose} className="text-2xl">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {history.length === 0 ? (
            <p className="text-gray-500 text-center">No previous projects.</p>
          ) : (
            <div className="space-y-4">
              {history.map((proj, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded-lg">
                  <p className="font-medium">{proj.goal || 'Untitled Project'}</p>
                  <p className="text-sm text-gray-500">{proj.tasks?.length || 0} tasks</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <ZeusProvider>
      <div className="min-h-screen">
        <Dashboard onShowHistory={() => setShowHistory(true)} />
        {showHistory && (
          <HistoryPanel onClose={() => setShowHistory(false)} history={[]} />
        )}
      </div>
    </ZeusProvider>
  );
}

export default App;
