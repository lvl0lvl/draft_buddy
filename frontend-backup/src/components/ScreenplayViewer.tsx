import React, { useState } from 'react';

interface ScreenplayContent {
  title: string;
  sceneNumber: number;
  location: string;
  timeOfDay: string;
  action: string;
  dialogue: DialogueLine[];
  parentheticals: any[];
  transitions: string[];
}

interface DialogueLine {
  characterId: string;
  characterName: string;
  text: string;
  emotion?: string;
  tone?: string;
  timestamp: Date;
}

export const ScreenplayViewer: React.FC = () => {
  const [screenplay, setScreenplay] = useState<ScreenplayContent | null>(null);
  const [fountainContent, setFountainContent] = useState<string>('');
  const [viewMode, setViewMode] = useState<'formatted' | 'fountain'>('formatted');

  // Mock screenplay data
  const mockScreenplay: ScreenplayContent = {
    title: 'The Confrontation',
    sceneNumber: 1,
    location: 'Coffee Shop',
    timeOfDay: 'Morning',
    action: 'SARAH sits at a corner table, nervously tapping her fingers on a notebook. MARCUS enters, looking around before spotting her.',
    dialogue: [
      {
        characterId: '1',
        characterName: 'SARAH',
        text: "I can't believe you're actually considering this. Do you know what this means?",
        emotion: 'frustrated',
        tone: 'excited',
        timestamp: new Date()
      },
      {
        characterId: '2',
        characterName: 'MARCUS',
        text: "I know exactly what it means. That's why I'm doing it. Sometimes you have to take risks.",
        emotion: 'determined',
        tone: 'neutral',
        timestamp: new Date()
      },
      {
        characterId: '1',
        characterName: 'SARAH',
        text: "Risks? This isn't a risk, this is... this is throwing everything away!",
        emotion: 'angry',
        tone: 'excited',
        timestamp: new Date()
      },
      {
        characterId: '2',
        characterName: 'MARCUS',
        text: "Maybe that's exactly what I need to do. Maybe I've been holding onto the wrong things for too long.",
        emotion: 'confused',
        tone: 'hesitant',
        timestamp: new Date()
      },
      {
        characterId: '1',
        characterName: 'SARAH',
        text: "And what about us? What about everything we've built together?",
        emotion: 'sad',
        tone: 'hesitant',
        timestamp: new Date()
      },
      {
        characterId: '2',
        characterName: 'MARCUS',
        text: "That's the thing, Sarah. I'm not sure we've built anything real. I think we've just been... comfortable.",
        emotion: 'determined',
        tone: 'neutral',
        timestamp: new Date()
      }
    ],
    parentheticals: [],
    transitions: ['FADE OUT.']
  };

  const generateFountainFormat = (screenplay: ScreenplayContent): string => {
    let fountain = '';
    
    // Title page
    fountain += 'Title: The Confrontation\n';
    fountain += 'Credit: Written by\n';
    fountain += 'Author: Multi-Agent Scene Writer\n';
    fountain += 'Draft date: ' + new Date().toLocaleDateString() + '\n';
    fountain += 'Contact:\n\n\n';

    // Scene heading
    fountain += `INT. ${screenplay.location.toUpperCase()} - ${screenplay.timeOfDay.toUpperCase()}\n\n`;

    // Action lines
    if (screenplay.action) {
      fountain += screenplay.action + '\n\n';
    }

    // Dialogue
    screenplay.dialogue.forEach(dialogueLine => {
      fountain += `\n${dialogueLine.characterName}\n`;
      if (dialogueLine.emotion && dialogueLine.emotion !== 'neutral') {
        fountain += `(${dialogueLine.emotion})\n`;
      }
      fountain += `${dialogueLine.text}\n\n`;
    });

    // Transitions
    screenplay.transitions.forEach(transition => {
      fountain += `\n${transition}\n`;
    });

    return fountain;
  };

  const loadSampleScreenplay = () => {
    setScreenplay(mockScreenplay);
    setFountainContent(generateFountainFormat(mockScreenplay));
  };

  const exportToFountain = () => {
    if (!screenplay) return;
    
    const fountain = generateFountainFormat(screenplay);
    const blob = new Blob([fountain], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${screenplay.title.replace(/\s+/g, '_')}.fountain`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const content = viewMode === 'fountain' ? fountainContent : JSON.stringify(screenplay, null, 2);
    navigator.clipboard.writeText(content);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Screenplay Viewer</h2>
        <div className="flex space-x-3">
          <button
            onClick={loadSampleScreenplay}
            className="bg-director text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Load Sample
          </button>
          {screenplay && (
            <>
              <button
                onClick={exportToFountain}
                className="bg-actor text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                Export Fountain
              </button>
              <button
                onClick={copyToClipboard}
                className="bg-scene text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors"
              >
                Copy to Clipboard
              </button>
            </>
          )}
        </div>
      </div>

      {/* View Mode Toggle */}
      {screenplay && (
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('formatted')}
            className={`px-4 py-2 rounded-lg ${
              viewMode === 'formatted'
                ? 'bg-director text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            } transition-colors`}
          >
            Formatted View
          </button>
          <button
            onClick={() => setViewMode('fountain')}
            className={`px-4 py-2 rounded-lg ${
              viewMode === 'fountain'
                ? 'bg-director text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            } transition-colors`}
          >
            Fountain Format
          </button>
        </div>
      )}

      {/* Screenplay Content */}
      {screenplay ? (
        <div className="bg-white rounded-lg shadow-md">
          {viewMode === 'formatted' ? (
            <div className="p-8">
              {/* Title */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{screenplay.title}</h1>
                <p className="text-gray-600">Scene {screenplay.sceneNumber}</p>
              </div>

              {/* Scene Heading */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 text-center">
                  INT. {screenplay.location.toUpperCase()} - {screenplay.timeOfDay.toUpperCase()}
                </h2>
              </div>

              {/* Action */}
              {screenplay.action && (
                <div className="mb-6">
                  <p className="text-gray-800 leading-relaxed">{screenplay.action}</p>
                </div>
              )}

              {/* Dialogue */}
              <div className="space-y-6">
                {screenplay.dialogue.map((dialogueLine, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {dialogueLine.characterName}
                      </h3>
                      {dialogueLine.emotion && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                          {dialogueLine.emotion}
                        </span>
                      )}
                      {dialogueLine.tone && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {dialogueLine.tone}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700 ml-4 leading-relaxed">{dialogueLine.text}</p>
                  </div>
                ))}
              </div>

              {/* Transitions */}
              {screenplay.transitions.length > 0 && (
                <div className="mt-8 text-center">
                  {screenplay.transitions.map((transition, index) => (
                    <p key={index} className="text-gray-600 font-medium">
                      {transition}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-6">
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed">
                {fountainContent}
              </pre>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="space-y-4">
            <div className="text-6xl text-gray-300">🎬</div>
            <h3 className="text-xl font-semibold text-gray-900">No Screenplay Loaded</h3>
            <p className="text-gray-600">
              Load a sample screenplay or generate one from the Scene Execution tab to view it here.
            </p>
            <button
              onClick={loadSampleScreenplay}
              className="bg-director text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Load Sample Screenplay
            </button>
          </div>
        </div>
      )}

      {/* Screenplay Stats */}
      {screenplay && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Screenplay Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-director">{screenplay.dialogue.length}</div>
              <div className="text-sm text-gray-600">Dialogue Lines</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-character">
                {new Set(screenplay.dialogue.map(d => d.characterName)).size}
              </div>
              <div className="text-sm text-gray-600">Characters</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-scene">
                {screenplay.dialogue.reduce((acc, d) => acc + d.text.split(' ').length, 0)}
              </div>
              <div className="text-sm text-gray-600">Words</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-actor">
                {Math.ceil(screenplay.dialogue.length / 2)}
              </div>
              <div className="text-sm text-gray-600">Est. Pages</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
