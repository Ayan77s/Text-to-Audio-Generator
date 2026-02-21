# AI Text-to-Audio Hub - Complete Guide

## 🚀 Project Overview

This is a **fully-functional text-to-audio application** with an advanced frontend and backend. The platform allows users to:

1. **Generate text** using AI language models
2. **Convert text to speech** with multiple voice options
3. **Manage history** of all generations
4. **Control audio playback** with real-time waveform visualization

---

## 🏗️ Architecture

### Backend Services

#### Text Generation API
- **Endpoint**: `POST /api/text/generate`
- **Features**:
  - Configurable temperature (randomness)
  - Adjustable max tokens (length)
  - Multiple model support (currently simulated)
  - Processing status tracking
  
- **Example**:
```javascript
POST /api/text/generate
{
  "prompt": "Write a short story",
  "temperature": 0.7,
  "maxTokens": 256,
  "userId": "user-123"
}
```

#### Text-to-Speech API
- **Endpoint**: `POST /api/audio/generate`
- **Features**:
  - Multiple voice profiles (alloy, echo, fable, onyx, nova, shimmer)
  - Adjustable playback speed (0.5x - 2x)
  - Audio URL generation
  - Duration tracking
  
- **Example**:
```javascript
POST /api/audio/generate
{
  "inputText": "Hello, this is a test",
  "voice": "alloy",
  "speed": 1.0,
  "model": "tts-1",
  "userId": "user-123"
}
```

#### History Endpoints
- **Get Text History**: `GET /api/text/history/:userId`
- **Get Audio History**: `GET /api/audio/history/:userId`

---

## 📊 Database Schema

### Users Table
- `id`: UUID (Primary Key)
- `username`: String (Unique)
- `password`: String
- `createdAt`: Timestamp

### Audio Generations Table
- `id`: UUID
- `userId`: UUID (Foreign Key → users.id)
- `inputText`: Text
- `audioUrl`: String (nullable)
- `duration`: Decimal (nullable)
- `voice`: String (default: "alloy")
- `speed`: Decimal (default: 1)
- `model`: String (default: "tts-1")
- `status`: String (pending|processing|completed|failed)
- `createdAt`, `updatedAt`: Timestamps

### Text Generations Table
- `id`: UUID
- `userId`: UUID (Foreign Key → users.id)
- `prompt`: Text
- `generatedText`: Text (nullable)
- `model`: String (default: "gpt2")
- `temperature`: Decimal (default: 0.7)
- `maxTokens`: Integer (default: 256)
- `status`: String (pending|processing|completed|failed)
- `createdAt`: Timestamp

---

## 🎨 Frontend Components

### Dashboard Page
**Path**: `/dashboard`

#### 1. Text Generator
- Input prompt with parameters
- Adjustable temperature slider
- Adjustable max tokens slider
- Copy generated output to clipboard
- Real-time output visualization

#### 2. Audio Studio
- Voice profile selection
- Playback speed control (0.5x - 2x)
- Input text display
- Audio synthesis button
- Interactive playback controls
- Animated waveform visualization
- Download button

#### 3. History Panel
- Tabbed interface (Audio / Text)
- Real-time history fetching
- Search functionality
- Status indicators
- Action buttons (play, download, more)
- Auto-refresh every 5 seconds

---

## ⚙️ How to Use

### Starting the Application

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Server runs on: http://localhost:5000
```

### Using the Application

1. **Navigate to Dashboard**
   - Click "Enter Studio" on the home page
   - Or go directly to `http://localhost:5000/dashboard`

2. **Generate Text**
   - Enter a prompt in the "Neural Prompt Input" panel
   - Adjust temperature for creativity (0 = deterministic, 1 = random)
   - Adjust max tokens for length (64-1024)
   - Click "Initialize Generation"
   - Wait for processing (simulated 2 seconds)
   - Generated text appears in "Console Output"

3. **Generate Audio**
   - After generating text, it's automatically passed to the Audio Studio
   - Select a voice profile from the dropdown
   - Adjust playback speed if desired
   - Click "Generate Audio"
   - Wait for synthesis (simulated 3 seconds)
   - Click the play button to hear the audio
   - Use the download button to save locally

4. **View History**
   - Check the "Generation Logs" panel
   - Switch between "Audio" and "Text" tabs
   - Search by prompt/text or voice
   - View status and timestamps
   - Download previous generations

---

## 🔧 API Response Examples

### Text Generation Response
```json
{
  "id": "gen-abc123",
  "status": "processing",
  "message": "Text generation started"
}
```

### Poll Text Generation Result
```json
{
  "id": "gen-abc123",
  "userId": "user-123",
  "prompt": "Write a poem",
  "generatedText": "...",
  "model": "gpt2",
  "temperature": "0.7",
  "maxTokens": 256,
  "status": "completed",
  "createdAt": "2026-02-20T10:30:00Z"
}
```

### Audio Generation Response
```json
{
  "id": "audio-xyz789",
  "status": "processing",
  "message": "Audio generation started"
}
```

### Poll Audio Generation Result
```json
{
  "id": "audio-xyz789",
  "userId": "user-123",
  "inputText": "Hello world",
  "audioUrl": "https://audio.example.com/audio-xyz789.mp3",
  "duration": "2.5",
  "voice": "alloy",
  "speed": "1",
  "model": "tts-1",
  "status": "completed",
  "createdAt": "2026-02-20T10:32:00Z",
  "updatedAt": "2026-02-20T10:32:05Z"
}
```

---

## 🔌 Integration Points

### Ready for Production APIs

This application is structured to easily integrate with:

1. **Text Generation**
   - HuggingFace Transformers
   - OpenAI GPT API
   - Cohere API
   - Google PaLM API

2. **Text-to-Speech**
   - ElevenLabs API (highly recommended)
   - OpenAI TTS API
   - Google Cloud Text-to-Speech
   - Azure Speech Services

3. **Database**
   - PostgreSQL (configured with Drizzle ORM)
   - MySQL
   - Any SQL database

---

## 📝 File Structure

```
shared/
  schema.ts                 # Database schemas
  
server/
  index.ts                  # Main server file
  routes.ts                 # API routes
  storage.ts                # Database interface
  
client/src/
  components/
    dashboard/
      TextGenerator.tsx     # Text generation component
      AudioStudio.tsx       # Audio synthesis component
      HistoryPanel.tsx      # History and logs
```

---

## 🎯 Next Steps for Production

1. **Replace Mock APIs** with real providers
   - Update `routes.ts` with actual API calls
   - Add API keys configuration
   - Implement proper error handling

2. **Setup Database**
   - Configure PostgreSQL connection
   - Run migrations: `npm run db:push`
   - Update storage.ts to use actual database

3. **Authentication**
   - Implement user authentication
   - Add JWT tokens
   - Protect API endpoints

4. **Deployment**
   - Build for production: `npm run build`
   - Start production server: `npm run start`
   - Deploy to hosting platform

---

## 🚀 Features Checklist

- ✅ Text generation with parameters
- ✅ Text-to-speech with voice selection
- ✅ Audio playback with waveform visualization
- ✅ Adjustable playback speed
- ✅ Generation history tracking
- ✅ Search and filter capabilities
- ✅ Real-time status updates
- ✅ Download generated audio
- ✅ Copy generated text to clipboard
- ✅ Responsive UI design
- ✅ TypeScript type safety
- ✅ Polling mechanism for async operations

---

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

---

## 🛠️ Troubleshooting

### App won't start
```bash
# Make sure Node.js 18+ is installed
node --version

# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### TypeScript errors
```bash
npm run check
```

### API errors
Check browser console (F12) for:
- Network tab for failed requests
- Application tab for stored data
- Console tab for JavaScript errors

---

## 📞 Support

For issues or questions, refer to:
- [Server Routes](server/routes.ts)
- [Frontend Components](client/src/components/dashboard/)
- [Database Schema](shared/schema.ts)

---

**Happy Generating! 🎉**
