import React, { useState, useEffect } from 'react';
import { CharacterManager } from './components/CharacterManager';
import { SceneExecutor } from './components/SceneExecutor';
import { ScreenplayViewer } from './components/ScreenplayViewer';
import { ProjectManager } from './components/ProjectManager';
import { ApiKeySetup } from './components/ApiKeySetup';

function App() {
  const [activeTab, setActiveTab] = useState<'characters' | 'scenes' | 'screenplay' | 'projects'>('projects');
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isCheckingApiKey, setIsCheckingApiKey] = useState(true);

  useEffect(() => {
    // Check if API key is already set
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/config/api-key');
      if (response.ok) {
        const data = await response.json();
        if (data.apiKey) {
          setApiKey(data.apiKey);
        }
      }
    } catch (error) {
      console.log('Backend not running or API key not set');
    } finally {
      setIsCheckingApiKey(false);
    }
  };

  const handleApiKeySet = (key: string) => {
    setApiKey(key);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Multi-Agent Scene Writer
              </h1>
            </div>
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('projects')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'projects'
                    ? 'bg-director text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Projects
              </button>
              <button
                onClick={() => setActiveTab('characters')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'characters'
                    ? 'bg-character text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Characters
              </button>
              <button
                onClick={() => setActiveTab('scenes')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'scenes'
                    ? 'bg-scene text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Scenes
              </button>
              <button
                onClick={() => setActiveTab('screenplay')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === 'screenplay'
                    ? 'bg-actor text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Screenplay
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isCheckingApiKey ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-director mx-auto"></div>
            <p className="mt-4 text-gray-600">Checking API key...</p>
          </div>
        ) : !apiKey ? (
          <ApiKeySetup onApiKeySet={handleApiKeySet} />
        ) : (
          <>
            {activeTab === 'projects' && <ProjectManager />}
            {activeTab === 'characters' && <CharacterManager />}
            {activeTab === 'scenes' && <SceneExecutor />}
            {activeTab === 'screenplay' && <ScreenplayViewer />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
