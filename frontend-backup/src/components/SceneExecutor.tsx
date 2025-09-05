import React, { useState, useEffect } from 'react';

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
    education: string;
    location: string;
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
  characters: string[];
}

interface DialogueLine {
  characterId: string;
  characterName: string;
  text: string;
  emotion?: string;
  tone?: string;
  timestamp: Date;
}

export const SceneExecutor: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);
  const [scene, setScene] = useState<Scene>({
    id: '',
    title: '',
    description: '',
    location: '',
    timeOfDay: '',
    mood: '',
    objective: '',
    conflict: '',
    characters: []
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDialogue, setGeneratedDialogue] = useState<DialogueLine[]>([]);
  const [showSceneForm, setShowSceneForm] = useState(false);

  useEffect(() => {
    // Mock characters data
    setCharacters([
      {
        id: '1',
        name: 'Sarah Chen',
        personality: {
          traits: ['intelligent', 'ambitious', 'perfectionist'],
          quirks: ['taps fingers when thinking', 'always carries a notebook'],
          speechPatterns: ['speaks precisely', 'uses formal language'],
          emotionalRange: ['controlled', 'passionate', 'frustrated']
        },
        motivations: ['career success', 'family approval', 'personal growth'],
        fears: ['failure', 'disappointing others', 'being ordinary'],
        demographics: {
          age: 28,
          gender: 'Female',
          occupation: 'Marketing Director',
          education: 'MBA',
          location: 'San Francisco'
        },
        backstory: 'Grew up in a competitive family where success was expected.'
      },
      {
        id: '2',
        name: 'Marcus Johnson',
        personality: {
          traits: ['charismatic', 'spontaneous', 'loyal'],
          quirks: ['makes jokes when nervous', 'always has a story'],
          speechPatterns: ['uses slang', 'speaks with enthusiasm'],
          emotionalRange: ['optimistic', 'passionate', 'protective']
        },
        motivations: ['helping others', 'creative expression', 'building relationships'],
        fears: ['letting people down', 'being alone', 'not being understood'],
        demographics: {
          age: 32,
          gender: 'Male',
          occupation: 'Graphic Designer',
          education: 'BFA',
          location: 'Los Angeles'
        },
        backstory: 'Former corporate worker who left to pursue his passion for design.'
      }
    ]);
  }, []);

  const handleCharacterToggle = (characterId: string) => {
    setSelectedCharacters(prev => 
      prev.includes(characterId) 
        ? prev.filter(id => id !== characterId)
        : [...prev, characterId]
    );
  };

  const handleSceneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScene({ ...scene, characters: selectedCharacters });
    setShowSceneForm(false);
  };

  const executeScene = async () => {
    if (selectedCharacters.length < 2) {
      alert('Please select at least 2 characters for the scene');
      return;
    }

    setIsGenerating(true);
    setGeneratedDialogue([]);

    try {
      // Mock API call - in real app, this would call the backend
      const response = await fetch('/api/sessions/execute-scene', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sceneId: scene.id || 'scene-1',
          projectId: 'project-1',
          characterIds: selectedCharacters,
          maxTurns: 10
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedDialogue(data.data.screenplay.dialogue || []);
      } else {
        // Mock data for demo
        const mockDialogue: DialogueLine[] = [
          {
            characterId: selectedCharacters[0],
            characterName: characters.find(c => c.id === selectedCharacters[0])?.name || 'Character 1',
            text: "I can't believe you're actually considering this. Do you know what this means?",
            emotion: 'frustrated',
            tone: 'excited',
            timestamp: new Date()
          },
          {
            characterId: selectedCharacters[1],
            characterName: characters.find(c => c.id === selectedCharacters[1])?.name || 'Character 2',
            text: "I know exactly what it means. That's why I'm doing it. Sometimes you have to take risks.",
            emotion: 'determined',
            tone: 'neutral',
            timestamp: new Date()
          },
          {
            characterId: selectedCharacters[0],
            characterName: characters.find(c => c.id === selectedCharacters[0])?.name || 'Character 1',
            text: "Risks? This isn't a risk, this is... this is throwing everything away!",
            emotion: 'angry',
            tone: 'excited',
            timestamp: new Date()
          },
          {
            characterId: selectedCharacters[1],
            characterName: characters.find(c => c.id === selectedCharacters[1])?.name || 'Character 2',
            text: "Maybe that's exactly what I need to do. Maybe I've been holding onto the wrong things for too long.",
            emotion: 'confused',
            tone: 'hesitant',
            timestamp: new Date()
          }
        ];
        
        setGeneratedDialogue(mockDialogue);
      }
    } catch (error) {
      console.error('Error executing scene:', error);
      // Use mock data on error
      const mockDialogue: DialogueLine[] = [
        {
          characterId: selectedCharacters[0],
          characterName: characters.find(c => c.id === selectedCharacters[0])?.name || 'Character 1',
          text: "I can't believe you're actually considering this. Do you know what this means?",
          emotion: 'frustrated',
          tone: 'excited',
          timestamp: new Date()
        },
        {
          characterId: selectedCharacters[1],
          characterName: characters.find(c => c.id === selectedCharacters[1])?.name || 'Character 2',
          text: "I know exactly what it means. That's why I'm doing it. Sometimes you have to take risks.",
          emotion: 'determined',
          tone: 'neutral',
          timestamp: new Date()
        }
      ];
      setGeneratedDialogue(mockDialogue);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Scene Execution</h2>
        <button
          onClick={() => setShowSceneForm(true)}
          className="bg-scene text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors"
        >
          Create New Scene
        </button>
      </div>

      {/* Scene Form Modal */}
      {showSceneForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl my-8">
            <h3 className="text-lg font-semibold mb-4">Create New Scene</h3>
            <form onSubmit={handleSceneSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Scene Title *
                  </label>
                  <input
                    type="text"
                    value={scene.title}
                    onChange={(e) => setScene({ ...scene, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={scene.location}
                    onChange={(e) => setScene({ ...scene, location: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time of Day
                  </label>
                  <select
                    value={scene.timeOfDay}
                    onChange={(e) => setScene({ ...scene, timeOfDay: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                  >
                    <option value="">Select time</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                    <option value="night">Night</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mood
                  </label>
                  <select
                    value={scene.mood}
                    onChange={(e) => setScene({ ...scene, mood: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                  >
                    <option value="">Select mood</option>
                    <option value="tense">Tense</option>
                    <option value="calm">Calm</option>
                    <option value="dramatic">Dramatic</option>
                    <option value="romantic">Romantic</option>
                    <option value="mysterious">Mysterious</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scene Objective *
                </label>
                <textarea
                  value={scene.objective}
                  onChange={(e) => setScene({ ...scene, objective: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                  rows={2}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Conflict
                </label>
                <textarea
                  value={scene.conflict}
                  onChange={(e) => setScene({ ...scene, conflict: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={scene.description}
                  onChange={(e) => setScene({ ...scene, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-scene"
                  rows={3}
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="bg-scene text-white px-4 py-2 rounded-md hover:bg-amber-600 transition-colors"
                >
                  Create Scene
                </button>
                <button
                  type="button"
                  onClick={() => setShowSceneForm(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Character Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Select Characters for Scene</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {characters.map((character) => (
            <div
              key={character.id}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                selectedCharacters.includes(character.id)
                  ? 'border-character bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleCharacterToggle(character.id)}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={selectedCharacters.includes(character.id)}
                  onChange={() => handleCharacterToggle(character.id)}
                  className="w-4 h-4 text-character focus:ring-character border-gray-300 rounded"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{character.name}</h4>
                  <p className="text-sm text-gray-600">{character.demographics.occupation}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {character.personality.traits.slice(0, 2).map((trait, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scene Details */}
      {scene.title && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Scene Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-gray-700">Title:</span>
              <p className="text-gray-900">{scene.title}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Location:</span>
              <p className="text-gray-900">{scene.location}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Time:</span>
              <p className="text-gray-900">{scene.timeOfDay}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Mood:</span>
              <p className="text-gray-900">{scene.mood}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Objective:</span>
              <p className="text-gray-900">{scene.objective}</p>
            </div>
            {scene.conflict && (
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">Conflict:</span>
                <p className="text-gray-900">{scene.conflict}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Execute Scene Button */}
      {selectedCharacters.length >= 2 && scene.title && (
        <div className="text-center">
          <button
            onClick={executeScene}
            disabled={isGenerating}
            className="bg-actor text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating Scene...' : 'Execute Scene'}
          </button>
        </div>
      )}

      {/* Generated Dialogue */}
      {generatedDialogue.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Generated Scene</h3>
          <div className="space-y-4">
            {generatedDialogue.map((dialogue, index) => (
              <div key={index} className="border-l-4 border-actor pl-4">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{dialogue.characterName}</h4>
                  {dialogue.emotion && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      {dialogue.emotion}
                    </span>
                  )}
                  {dialogue.tone && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {dialogue.tone}
                    </span>
                  )}
                </div>
                <p className="text-gray-700">{dialogue.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
