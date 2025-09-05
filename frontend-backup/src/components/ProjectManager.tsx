import React, { useState, useEffect } from 'react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
  storyFramework: string;
  createdAt: string;
}

export const ProjectManager: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    storyFramework: 'free-form'
  });

  useEffect(() => {
    // Mock data for now
    setProjects([
      {
        id: '1',
        name: 'Sample Project',
        description: 'A sample multi-agent scene writing project',
        status: 'active',
        storyFramework: 'free-form',
        createdAt: new Date().toISOString()
      }
    ]);
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const project: Project = {
      id: `project-${Date.now()}`,
      name: newProject.name,
      description: newProject.description,
      status: 'draft',
      storyFramework: newProject.storyFramework,
      createdAt: new Date().toISOString()
    };

    setProjects([...projects, project]);
    setNewProject({ name: '', description: '', storyFramework: 'free-form' });
    setShowCreateForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Projects</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-director text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Create New Project
        </button>
      </div>

      {/* Create Project Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Create New Project</h3>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-director"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-director"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Story Framework
                </label>
                <select
                  value={newProject.storyFramework}
                  onChange={(e) => setNewProject({ ...newProject, storyFramework: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-director"
                >
                  <option value="free-form">Free Form</option>
                  <option value="three-act">Three Act Structure</option>
                  <option value="hero-journey">Hero's Journey</option>
                </select>
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="bg-director text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
                >
                  Create Project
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${
                project.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {project.status}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Framework:</span>
                <span className="font-medium">{project.storyFramework}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Created:</span>
                <span className="font-medium">
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="bg-character text-white px-3 py-1 rounded text-sm hover:bg-purple-600 transition-colors">
                Manage Characters
              </button>
              <button className="bg-scene text-white px-3 py-1 rounded text-sm hover:bg-amber-600 transition-colors">
                Create Scene
              </button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No projects yet. Create your first project to get started!</p>
        </div>
      )}
    </div>
  );
};
