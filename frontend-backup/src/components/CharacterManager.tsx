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

export const CharacterManager: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [newCharacter, setNewCharacter] = useState({
    name: '',
    age: 25,
    gender: '',
    occupation: '',
    education: '',
    location: '',
    traits: '',
    quirks: '',
    speechPatterns: '',
    emotionalRange: '',
    motivations: '',
    fears: '',
    backstory: ''
  });

  useEffect(() => {
    // Mock data for now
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
        backstory: 'Grew up in a competitive family where success was expected. Worked her way up from intern to director in just 5 years.'
      }
    ]);
  }, []);

  const handleCreateCharacter = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const character: Character = {
      id: `character-${Date.now()}`,
      name: newCharacter.name,
      personality: {
        traits: newCharacter.traits.split(',').map(t => t.trim()).filter(t => t),
        quirks: newCharacter.quirks.split(',').map(q => q.trim()).filter(q => q),
        speechPatterns: newCharacter.speechPatterns.split(',').map(s => s.trim()).filter(s => s),
        emotionalRange: newCharacter.emotionalRange.split(',').map(e => e.trim()).filter(e => e)
      },
      motivations: newCharacter.motivations.split(',').map(m => m.trim()).filter(m => m),
      fears: newCharacter.fears.split(',').map(f => f.trim()).filter(f => f),
      demographics: {
        age: newCharacter.age,
        gender: newCharacter.gender,
        occupation: newCharacter.occupation,
        education: newCharacter.education,
        location: newCharacter.location
      },
      backstory: newCharacter.backstory
    };

    setCharacters([...characters, character]);
    setNewCharacter({
      name: '',
      age: 25,
      gender: '',
      occupation: '',
      education: '',
      location: '',
      traits: '',
      quirks: '',
      speechPatterns: '',
      emotionalRange: '',
      motivations: '',
      fears: '',
      backstory: ''
    });
    setShowCreateForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Characters</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-character text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
        >
          Create New Character
        </button>
      </div>

      {/* Create Character Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl my-8">
            <h3 className="text-lg font-semibold mb-4">Create New Character</h3>
            <form onSubmit={handleCreateCharacter} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={newCharacter.name}
                    onChange={(e) => setNewCharacter({ ...newCharacter, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={newCharacter.age}
                    onChange={(e) => setNewCharacter({ ...newCharacter, age: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <input
                    type="text"
                    value={newCharacter.gender}
                    onChange={(e) => setNewCharacter({ ...newCharacter, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation
                  </label>
                  <input
                    type="text"
                    value={newCharacter.occupation}
                    onChange={(e) => setNewCharacter({ ...newCharacter, occupation: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Personality Traits (comma-separated)
                </label>
                <input
                  type="text"
                  value={newCharacter.traits}
                  onChange={(e) => setNewCharacter({ ...newCharacter, traits: e.target.value })}
                  placeholder="e.g., intelligent, ambitious, perfectionist"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Motivations (comma-separated)
                </label>
                <input
                  type="text"
                  value={newCharacter.motivations}
                  onChange={(e) => setNewCharacter({ ...newCharacter, motivations: e.target.value })}
                  placeholder="e.g., career success, family approval, personal growth"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fears (comma-separated)
                </label>
                <input
                  type="text"
                  value={newCharacter.fears}
                  onChange={(e) => setNewCharacter({ ...newCharacter, fears: e.target.value })}
                  placeholder="e.g., failure, disappointing others, being ordinary"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Backstory
                </label>
                <textarea
                  value={newCharacter.backstory}
                  onChange={(e) => setNewCharacter({ ...newCharacter, backstory: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-character"
                  rows={3}
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="bg-character text-white px-4 py-2 rounded-md hover:bg-purple-600 transition-colors"
                >
                  Create Character
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Characters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <div key={character.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{character.name}</h3>
              <span className="text-sm text-gray-500">{character.demographics.age} years old</span>
            </div>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-700">Occupation:</span>
                <p className="text-gray-600">{character.demographics.occupation}</p>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-700">Traits:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {character.personality.traits.map((trait, index) => (
                    <span key={index} className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-700">Motivations:</span>
                <p className="text-gray-600 text-sm">{character.motivations.join(', ')}</p>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-700">Fears:</span>
                <p className="text-gray-600 text-sm">{character.fears.join(', ')}</p>
              </div>
            </div>
            
            <div className="mt-4 flex space-x-2">
              <button 
                onClick={() => setSelectedCharacter(character)}
                className="bg-character text-white px-3 py-1 rounded text-sm hover:bg-purple-600 transition-colors"
              >
                View Details
              </button>
              <button className="bg-scene text-white px-3 py-1 rounded text-sm hover:bg-amber-600 transition-colors">
                Use in Scene
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Character Detail Modal */}
      {selectedCharacter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg w-full max-w-4xl my-8">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-semibold">{selectedCharacter.name}</h3>
              <button
                onClick={() => setSelectedCharacter(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Demographics</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-medium">Age:</span> {selectedCharacter.demographics.age}</p>
                    <p><span className="font-medium">Gender:</span> {selectedCharacter.demographics.gender}</p>
                    <p><span className="font-medium">Occupation:</span> {selectedCharacter.demographics.occupation}</p>
                    <p><span className="font-medium">Education:</span> {selectedCharacter.demographics.education}</p>
                    <p><span className="font-medium">Location:</span> {selectedCharacter.demographics.location}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Personality</h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium">Traits:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedCharacter.personality.traits.map((trait, index) => (
                          <span key={index} className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium">Quirks:</span>
                      <p className="text-sm text-gray-600">{selectedCharacter.personality.quirks.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Motivations</h4>
                  <ul className="text-sm space-y-1">
                    {selectedCharacter.motivations.map((motivation, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        {motivation}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Fears</h4>
                  <ul className="text-sm space-y-1">
                    {selectedCharacter.fears.map((fear, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        {fear}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Backstory</h4>
                  <p className="text-sm text-gray-600">{selectedCharacter.backstory}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {characters.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No characters yet. Create your first character to get started!</p>
        </div>
      )}
    </div>
  );
};
