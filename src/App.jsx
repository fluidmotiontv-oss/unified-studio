import React, { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout.jsx';
import { TVAutomationDeck } from './components/tv/TVAutomationDeck.jsx';
import { DawnEngine } from './components/audio/DawnEngine.jsx';
import { ModuleRenderer } from './components/modules/ModuleRenderer.jsx';
import { useModuleManager } from './hooks/useModuleManager.js';
import { HolidayParkHub } from './components/HolidayParkHub.jsx';

function App() {
  const [mode, setMode] = useState('holiday-park');
  const [activeView, setActiveView] = useState('split');
  const { activeModules } = useModuleManager();

  if (mode === 'holiday-park') {
    return <HolidayParkHub onOpenStudio={() => setMode('studio')} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <button onClick={() => setMode('holiday-park')} className="fixed bottom-3 right-3 z-50 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow-lg">
        Holiday Park Hub
      </button>
      <DashboardLayout activeView={activeView} setActiveView={setActiveView} tvPanel={<TVAutomationDeck />} audioPanel={<DawnEngine />} />
      {activeModules.map(([instanceId, instance]) => (
        <ModuleRenderer key={instanceId} instance={instance} />
      ))}
    </div>
  );
}

export default App;
