import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

// Types
interface Character {
  id: string;
  name: string;
  personality: {
    traits: string[];
    quirks: string[];
    speechPatterns: string[];
    emotionalRange: string[];
  };
  motivations: string[];
  fears: string[];
  demographics: {
    age: number;
    gender: string;
    occupation: string;
  };
  backstory: string;
}

interface Scene {
  id: string;
  title: string;
  description: string;
  location: string;
  timeOfDay: string;
  mood: string;
  objective: string;
  conflict: string;
  status: string;
}

function App() {
  const [connected, setConnected] = useState(false);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(true);
  const [generatedScript, setGeneratedScript] = useState<string>('');

  // Check connection and API key on mount
  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const response = await axios.get('http://localhost:3001/health');
      setConnected(response.status === 200);
      
      // Check if API key is set
      const apiResponse = await axios.get('http://localhost:3001/api/config/api-key');
      if (apiResponse.data.apiKey) {
        setApiKey(apiResponse.data.apiKey);
        setShowApiKeyInput(false);
      }
    } catch (error) {
      setConnected(false);
    }
  };

  const handleApiKeySubmit = async (key: string) => {
    try {
      await axios.post('http://localhost:3001/api/config/api-key', { apiKey: key });
      setApiKey(key);
      setShowApiKeyInput(false);
    } catch (error) {
      console.error('Failed to save API key:', error);
    }
  };

  const generateScene = async () => {
    if (!currentScene || characters.length === 0) return;
    
    setIsGenerating(true);
    try {
      const response = await axios.post('http://localhost:3001/api/sessions/execute-scene', {
        sceneId: currentScene.id,
        projectId: 'default-project',
        characterIds: characters.map(c => c.id),
        maxTurns: 10
      });
      
      if (response.data.success) {
        setGeneratedScript(response.data.data.screenplay.action || 'Scene generated successfully!');
      }
    } catch (error) {
      console.error('Failed to generate scene:', error);
      setGeneratedScript('Error generating scene. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (showApiKeyInput) {
    return (
      <div className="console-container">
        <div className="console-header">
          <div className="console-logo">◆</div>
          <div className="console-title">MULTI-AGENT SCENE WRITER SYSTEM</div>
        </div>
        
        <div className="main-content">
          <div className="content-column left-column">
            <div className="panel">
              <div className="panel-header">API KEY CONFIGURATION</div>
              <div style={{ marginBottom: '1rem' }}>
                <input
                  type="password"
                  placeholder="Enter OpenAI API Key (sk-...)"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    backgroundColor: 'var(--bg-color)',
                    color: 'var(--primary-color)',
                    border: '1px solid var(--primary-color)',
                    fontFamily: 'inherit'
                  }}
                />
              </div>
              <div className="console-button" onClick={() => handleApiKeySubmit(apiKey)}>
                INITIALIZE SYSTEM
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="console-container">
      <div className="console-header">
        <div className="console-logo">◆</div>
        <div className="console-title">MULTI-AGENT SCENE WRITER SYSTEM</div>
      </div>
      
      <div className="main-content">
        {/* Left column - Character and Scene Management */}
        <div className="content-column left-column">
          {/* Character Management */}
          <div className="panel">
            <div className="panel-header">CHARACTER DATABASE</div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span className="data-value">{characters.length} CHARACTERS LOADED</span>
            </div>
            {characters.length === 0 ? (
              <div>No characters available. Create characters to begin scene generation.</div>
            ) : (
              <div>
                {characters.slice(0, 3).map((char, i) => (
                  <div key={i} style={{ marginBottom: '0.25rem' }}>
                    <span className="data-value">{char.name}</span> - {char.demographics.occupation}
                  </div>
                ))}
                {characters.length > 3 && <div>...and {characters.length - 3} more</div>}
              </div>
            )}
          </div>

          {/* Scene Management */}
          <div className="panel">
            <div className="panel-header">SCENE CONTROL</div>
            {currentScene ? (
              <div>
                <div><span className="data-value">{currentScene.title}</span></div>
                <div>Location: {currentScene.location}</div>
                <div>Mood: {currentScene.mood}</div>
                <div>Status: {currentScene.status}</div>
              </div>
            ) : (
              <div>No scene selected</div>
            )}
          </div>

          {/* Generation Controls */}
          <div className="panel">
            <div className="panel-header">AI GENERATION ENGINE</div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span className="data-value">{isGenerating ? 'GENERATING...' : 'READY'}</span>
            </div>
            <div className="console-button" onClick={generateScene} disabled={isGenerating}>
              {isGenerating ? 'PROCESSING...' : 'GENERATE SCENE'}
            </div>
          </div>
        </div>
        
        {/* Right column - Output and Controls */}
        <div className="content-column right-column">
          {/* System Status */}
          <div className="panel">
            <div className="panel-header">SYSTEM STATUS</div>
            <div className={connected ? "status-connected" : ""}>
              {connected ? "CONNECTED" : "DISCONNECTED"}
            </div>
            <div>
              <div>1 [ 0.0% ] AI Agents: {characters.length} loaded</div>
              <div>2 [ 0.0% ] Scenes: {scenes.length} available</div>
              <div>3 [ 0.0% ] Uptime: {new Date().toLocaleTimeString()}</div>
              <div>4 [ 0.0% ] OpenAI API: {apiKey ? 'CONFIGURED' : 'NOT SET'}</div>
            </div>
          </div>
          
          {/* Generated Script Output */}
          <div className="panel">
            <div className="panel-header">GENERATED SCRIPT OUTPUT</div>
            <div style={{ 
              height: '200px', 
              overflow: 'auto', 
              backgroundColor: 'rgba(255, 215, 0, 0.1)',
              padding: '0.5rem',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              whiteSpace: 'pre-wrap'
            }}>
              {generatedScript || 'No script generated yet. Click GENERATE SCENE to create AI-powered dialogue.'}
            </div>
          </div>
          
          {/* Control Buttons */}
          <div className="button-grid-container">
            <div className="button-grid">
              <div className="console-button" onClick={() => setCharacters([])}>CLR</div>
              <div className="console-button" onClick={checkConnection}>CONN</div>
              <div className="console-button" onClick={() => setGeneratedScript('')}>CLR</div>
              <div className="console-button" onClick={() => setShowApiKeyInput(true)}>API</div>
              <div className="console-button" onClick={generateScene}>GEN</div>
              
              <div className="console-button">NEW</div>
              <div className="console-button">SAVE</div>
              <div className="console-button">LOAD</div>
              <div className="console-button">EXPORT</div>
              <div className="console-button">HELP</div>
              
              <div className="console-button">CHAR</div>
              <div className="console-button">SCENE</div>
              <div className="console-button">EDIT</div>
              <div className="console-button">RUN</div>
              <div className="console-button">STOP</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App