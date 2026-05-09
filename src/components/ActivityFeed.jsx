import { useEffect, useRef } from 'react';
import { useZeus } from '../context/ZeusContext';

export default function ActivityFeed() {
  const { activities } = useZeus();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activities]);

  return (
    <div className="card p-4 h-[400px] flex flex-col">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span>📊</span> Activity Feed
      </h2>
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 pr-2"
      >
        {activities.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No activity yet. Run a project to see the agent workflow.</p>
        ) : (
          activities.map((activity, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-2 rounded bg-white/5 text-sm"
            >
              <span className="text-gray-500 text-xs font-mono whitespace-nowrap">
                {activity.timestamp}
              </span>
              <span className="text-lg">{activity.agent?.symbol || '🤖'}</span>
              <span className="text-gray-300 flex-1">{activity.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
