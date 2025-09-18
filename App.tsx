
import React from 'react';
import Header from './components/Header';
import SystemVisualizer from './components/SystemVisualizer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main>
        <SystemVisualizer />
      </main>
      <footer className="text-center py-4 text-xs text-gray-500">
        <p>A visualization of a serverless, event-driven architecture for automated content creation on YouTube.</p>
      </footer>
    </div>
  );
};

export default App;
