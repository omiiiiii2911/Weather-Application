# SanchAI Analytics – Weather Application

A production-ready weather chatbot application powered by Groq LLM and LangChain agent framework.

## Project Overview

SanchAI Analytics is a full-stack web application that allows users to ask natural language queries about weather in any city. The application uses an intelligent AI agent that understands user intent, extracts city names, and fetches real-time weather data.

**Features:**
- Natural language weather queries
- Real-time weather data from OpenWeatherMap
- AI-powered city detection using Groq LLM
- Clean, responsive chat interface
- Production-ready error handling

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Backend** | FastAPI (Python) |
| **LLM** | Groq (Mixtral 8x7B) |
| **Agent Framework** | LangChain |
| **Weather Data** | OpenWeatherMap API |
| **API Communication** | REST (JSON) |

## Project Structure

```
root/
│
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── agent.py             # LangChain agent setup
│   │   ├── tools/
│   │   │   └── weather_tool.py   # OpenWeatherMap integration
│   │   ├── schemas.py            # Pydantic models
│   │   └── config.py             # Configuration & environment
│   ├── requirements.txt           # Python dependencies
│   └── .env.example               # Environment template
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main React component
│   │   ├── App.css               # Styling
│   │   ├── main.jsx              # React entry point
│   │   └── api.js                # Backend API client
│   ├── index.html                # HTML template
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite configuration
│
└── README.md                      # This file
```

## Setup Instructions

### Prerequisites

- Python 3.8+ (for backend)
- Node.js 16+ (for frontend)
- Groq API key (free tier available)
- OpenWeatherMap API key (free tier available)

### Step 1: Get API Keys

1. **Groq API Key:**
   - Visit https://console.groq.com
   - Sign up for free
   - Create an API key from the dashboard

2. **OpenWeatherMap API Key:**
   - Visit https://openweathermap.org/api
   - Sign up for free
   - Create an API key from your account

### Step 2: Setup Backend

```bash
# Navigate to backend directory
cd backend

# Create .env file from template
cp .env.example .env

# Edit .env with your API keys
# On Windows:
notepad .env
# On macOS/Linux:
# nano .env
```

Add your API keys to `.env`:
```
GROQ_API_KEY=your_groq_api_key_here
OPENWEATHER_API_KEY=your_openweather_api_key_here
```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

Run the backend server:
```bash
uvicorn app.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`
- Health check: `http://localhost:8000/health`
- Swagger docs: `http://localhost:8000/docs`

### Step 3: Setup Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will open automatically at `http://localhost:5173`

## How to Use

1. **Start both servers** (backend on port 8000, frontend on port 5173)
2. **Open the web app** in your browser
3. **Ask about weather** using natural language:
   - "What's the weather in Pune?"
   - "How's the weather in London today?"
   - "Tell me the weather for New York"
   - "Weather in Tokyo?"

The AI agent will:
- Understand your query
- Extract the city name
- Fetch real-time weather data
- Return a human-readable response

## Example Queries

```
User: "What's the weather of Pune?"
Assistant: "It's 24°C in Pune, IN today with clear skies. Humidity is 45% and wind speed is 3.2 m/s."

User: "weather of pune today"
Assistant: "It's 24°C in Pune, IN today with clear skies. Humidity is 45% and wind speed is 3.2 m/s."

User: "tell me today's weather in London"
Assistant: "It's 12°C in London, GB today with overcast clouds. Humidity is 72% and wind speed is 5.1 m/s."
```

## API Documentation

### POST /chat
Process a weather query

**Request:**
```json
{
  "query": "What's the weather in Pune?"
}
```

**Response:**
```json
{
  "response": "It's 24°C in Pune, IN today with clear skies. Humidity is 45% and wind speed is 3.2 m/s."
}
```

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "healthy"
}
```

## Backend Architecture

### Config (`app/config.py`)
- Loads environment variables
- Validates API keys at startup
- Throws error if keys are missing

### Schemas (`app/schemas.py`)
- `ChatRequest`: Defines request structure
- `ChatResponse`: Defines response structure

### Weather Tool (`app/tools/weather_tool.py`)
- Fetches weather from OpenWeatherMap API
- Handles errors gracefully
- Returns formatted weather string with:
  - Temperature
  - Weather description
  - Humidity
  - Wind speed
  - City and country name

### Agent (`app/agent.py`)
- Creates ChatGroq instance
- Implements weather_tool as LangChain tool
- Initializes ZERO_SHOT_REACT_DESCRIPTION agent
- Processes user queries and returns responses

### Main API (`app/main.py`)
- FastAPI application with CORS enabled
- `/chat` endpoint for query processing
- `/health` endpoint for status checks

## Frontend Architecture

### API Client (`src/api.js`)
- `sendQuery(query)`: Sends query to backend API
- Handles fetch errors and HTTP status codes
- Returns agent response text

### Main Component (`src/App.jsx`)
- State management for queries and messages
- Chat UI with message history
- Loading states
- Error handling and display
- Form submission handling

### Styling (`src/App.css`)
- Responsive design for mobile and desktop
- Gradient background
- Chat bubble styling
- Smooth animations

## Development & Deployment

### Development

```bash
# Terminal 1: Backend
cd backend
uvicorn app.main:app --reload

# Terminal 2: Frontend
cd frontend
npm run dev
```

### Build Frontend for Production

```bash
cd frontend
npm run build
# Output in frontend/dist/
```

### Deploy Backend

Recommended platforms:
- Railway
- Heroku
- AWS Lambda (with serverless framework)
- DigitalOcean App Platform

## Troubleshooting

### Backend Issues

**ModuleNotFoundError:**
```bash
pip install -r requirements.txt
```

**API Key errors:**
- Ensure `.env` file exists in `backend/` directory
- Check API keys are valid and not revoked

**CORS errors:**
- Backend has CORS enabled for all origins (`allow_origins=["*"]`)
- Ensure backend is running on port 8000

### Frontend Issues

**Module not found errors:**
```bash
npm install
```

**Backend connection refused:**
- Verify backend is running: `http://localhost:8000/health`
- Check CORS is enabled in backend

**API errors:**
- Check network tab in browser DevTools
- Verify request format in `api.js`

## Environment Variables

### Backend (.env)

```
GROQ_API_KEY=sk_xxxxxxxxxxxxx
OPENWEATHER_API_KEY=xxxxxxxxxxxxxxxxxxxxxxx
```

Do NOT commit `.env` to version control.

## Dependencies

### Backend
- `fastapi` - Web framework
- `uvicorn` - ASGI server
- `python-dotenv` - Environment variable management
- `requests` - HTTP client
- `langchain` - Agent framework
- `langchain-groq` - Groq LLM integration
- `pydantic` - Data validation

### Frontend
- `react` - UI framework
- `react-dom` - React DOM
- `vite` - Build tool

## Performance Considerations

- LangChain agent caching reduces API calls
- Weather data is fresh on each query (no caching)
- Frontend message limit: reasonable history (no storage persistence)
- Groq's Mixtral-8x7B model is fast and cost-effective

## Security Notes

- API keys must never be exposed to frontend
- CORS is enabled for development (restrict in production)
- Input validation on both frontend and backend
- Error messages don't leak sensitive information

## Future Enhancements

- Multi-city queries
- Weather forecasts (5-day, hourly)
- Comparison between cities
- User preferences (temperature unit, language)
- Chat history persistence
- Rate limiting
- User authentication

## Support & Feedback

For issues or improvements, please check:
- Backend logs for API errors
- Browser console for frontend errors
- Network tab for API communication

---

**Author:** Vaishnavi Lawate

**Version:** 1.0.0

**Last Updated:** December 2025

**License:** MIT
#   W e a t h e r _ a p p  
 #   W e a t h e r - A p p l i c a t i o n  
 