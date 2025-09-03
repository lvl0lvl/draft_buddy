# Multi-Agent Scene Writer

A revolutionary AI-powered platform for screenwriters, playwrights, and content creators that generates authentic character-driven dialogue and scenes using multi-agent AI technology.

## 🎬 Features

### Multi-Agent Architecture
- **Director Agent**: Orchestrates scenes based on story frameworks (3-act, Hero's Journey, free-form)
- **Actor Agents**: Each represents a character with detailed personality profiles
- **Real-time Scene Execution**: Dynamic conflict resolution and authentic character interactions

### Character Development System
- **Comprehensive Character Sheets**: Personality traits, motivations, fears, quirks
- **Psychological Profiling**: Enneagram types, spiral dynamics levels
- **Demographics & Backstory**: Age, occupation, education, location, personal history
- **Relationship Mapping**: Character connections and dynamics

### Scene Generation
- **Authentic Dialogue**: Character-consistent speech patterns and emotional responses
- **Dynamic Conflict Resolution**: AI agents adapt to scene progression
- **Tone & Temperature Controls**: Fine-tune character behavior and creativity
- **Real-time Interaction**: Live scene generation with director intervention

### Screenplay Output
- **Professional Format**: Industry-standard screenplay formatting
- **Fountain Export**: Compatible with Final Draft, WriterDuet, and other screenwriting software
- **Visual Distinction**: Color-coded director vs. actor outputs
- **Scene Re-run Capabilities**: Iterate and refine generated content

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- OpenAI API key
- Redis (optional, for caching)

### Installation

1. **Clone and Setup**
   ```bash
   cd projects/proj-multi-agent-scene-writer
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your database and OpenAI API key
   npm run build
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Database Setup**
   ```bash
   # Create PostgreSQL database
   createdb multi_agent_scene_writer
   
   # Run schema
   psql multi_agent_scene_writer < backend/src/database/schema.sql
   ```

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/multi_agent_scene_writer

# OpenAI API
OPENAI_API_KEY=your_openai_api_key_here

# Server
PORT=3001
NODE_ENV=development

# Redis (optional)
REDIS_URL=redis://localhost:6379
```

## 🎭 How It Works

### 1. Character Creation
- Define detailed character profiles with personality traits, motivations, and fears
- Set demographic information and backstory
- Configure speech patterns and emotional ranges

### 2. Scene Setup
- Choose characters for the scene
- Define location, time, mood, and objectives
- Set up conflict and dramatic tension

### 3. Multi-Agent Execution
- **Director Agent** provides scene context and direction
- **Actor Agents** generate authentic dialogue based on character profiles
- Real-time conflict resolution and scene progression
- Dynamic tone and temperature adjustments

### 4. Screenplay Output
- Professional screenplay formatting
- Fountain format export for industry software
- Character consistency tracking
- Scene statistics and analysis

## 🏗️ Architecture

### Backend (Node.js + TypeScript)
- **Express.js** API server
- **PostgreSQL** database with comprehensive schema
- **OpenAI GPT-4** integration for AI agents
- **Redis** caching (optional)
- **TypeScript** for type safety

### Frontend (React + TypeScript)
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Component-based architecture**
- **Real-time scene generation UI**

### AI Agents
- **DirectorAgent**: Scene orchestration and story framework guidance
- **ActorAgent**: Character-specific dialogue and action generation
- **SceneExecutionService**: Multi-agent coordination and turn management

## 📊 Database Schema

The application uses a comprehensive PostgreSQL schema with:
- **Users & Projects**: User management and project organization
- **Characters**: Detailed character profiles and relationships
- **Scenes**: Scene definitions and screenplay content
- **Sessions**: Multi-agent execution sessions and turn history
- **Dialogue**: Character dialogue with emotion and tone tracking

## 🎯 Use Cases

### Screenwriters
- Generate authentic character dialogue for scripts
- Explore character dynamics and relationships
- Develop scenes with proper dramatic structure
- Export to industry-standard formats

### Playwrights
- Create character-driven theatrical dialogue
- Develop ensemble scenes with multiple characters
- Explore psychological character development
- Generate conflict-driven dramatic moments

### Content Creators
- Develop authentic character voices for stories
- Create engaging dialogue for various media
- Explore character backstories and motivations
- Generate scene ideas and dramatic situations

### Creative Professionals
- Character development workshops
- Dialogue writing exercises
- Scene structure analysis
- Creative writing inspiration

## 🔧 API Endpoints

### Characters
- `GET /api/characters/project/:projectId` - Get project characters
- `POST /api/characters` - Create new character
- `PUT /api/characters/:id` - Update character
- `DELETE /api/characters/:id` - Delete character

### Scenes
- `GET /api/scenes/project/:projectId` - Get project scenes
- `POST /api/scenes` - Create new scene

### Sessions
- `POST /api/sessions/execute-scene` - Execute multi-agent scene
- `POST /api/sessions/generate-turn` - Generate single character turn
- `POST /api/sessions/export-fountain` - Export to Fountain format

## 🚀 Deployment

### Vercel (Frontend)
```bash
cd frontend
vercel --prod
```

### Railway (Backend)
```bash
cd backend
railway login
railway init
railway up
```

### Environment Setup
- Set up PostgreSQL database
- Configure OpenAI API key
- Set environment variables in deployment platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🎬 Roadmap

- [ ] Advanced story framework templates
- [ ] Character relationship visualization
- [ ] Collaborative editing features
- [ ] Voice synthesis for character dialogue
- [ ] Integration with screenwriting software
- [ ] Advanced analytics and insights
- [ ] Mobile application
- [ ] Multi-language support

---

**Multi-Agent Scene Writer** - Where AI meets authentic storytelling. 🎭✨
