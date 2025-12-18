# SanchAI Analytics - Architecture & Flow Diagrams

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                     USER'S COMPUTER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  WEB BROWSER                                  │  │
│  │  http://localhost:5173                                       │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  REACT FRONTEND (Vite)                                 │ │  │
│  │  │  ┌──────────────────────────────────────────────────┐ │ │  │
│  │  │  │  Chat Interface                                   │ │ │  │
│  │  │  │  ┌─────────────────────┐                        │ │ │  │
│  │  │  │  │  Input Text Box     │  User Types Query    │ │ │  │
│  │  │  │  └─────────────────────┘                        │ │ │  │
│  │  │  │  ┌─────────────────────┐                        │ │ │  │
│  │  │  │  │   Send Button       │  Sends to Backend    │ │ │  │
│  │  │  │  └─────────────────────┘                        │ │ │  │
│  │  │  │                                                  │ │ │  │
│  │  │  │  ┌─────────────────────┐                        │ │ │  │
│  │  │  │  │  Message History    │  Shows Responses     │ │ │  │
│  │  │  │  │  - User messages    │                        │ │ │  │
│  │  │  │  │  - Bot responses    │                        │ │ │  │
│  │  │  │  └─────────────────────┘                        │ │ │  │
│  │  │  └──────────────────────────────────────────────────┘ │ │  │
│  │  │         ↓ fetch() API call                             │ │  │
│  │  │  api.js sendQuery()                                    │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                          ↓                                            │
│  Network Request: POST http://localhost:8000/chat                   │
│  Content-Type: application/json                                      │
│  Body: { "query": "What's the weather in Pune?" }                   │
│                          ↓                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  FASTAPI BACKEND                              │  │
│  │  http://localhost:8000                                       │  │
│  │  uvicorn app.main:app --reload                              │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  POST /chat endpoint (main.py)                         │ │  │
│  │  │  - Receives ChatRequest(query: str)                    │ │  │
│  │  │  - Calls process_query(query)                          │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                      ↓                                         │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  agent.py - process_query()                            │ │  │
│  │  │  1. Create ChatGroq instance                           │ │  │
│  │  │     - Model: mixtral-8x7b-32768                        │ │  │
│  │  │     - API Key from config.py                           │ │  │
│  │  │  2. Initialize LangChain Agent                         │ │  │
│  │  │     - Type: ZERO_SHOT_REACT_DESCRIPTION               │ │  │
│  │  │     - Tools: [weather_tool]                            │ │  │
│  │  │  3. Agent.run(query)                                   │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                      ↓                                         │  │
│  │  Agent analyzes: "What's the weather in Pune?"                │  │
│  │  Decides: "I should use weather_tool for Pune"               │  │
│  │                      ↓                                         │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  weather_tool (tools/weather_tool.py)                  │ │  │
│  │  │  @tool decorator - get_weather(city_name: str)         │ │  │
│  │  │  1. Calls: requests.get(openweathermap.org/data/2.5)   │ │  │
│  │  │  2. URL params:                                        │ │  │
│  │  │     - q=Pune (city name)                               │ │  │
│  │  │     - appid=OPENWEATHER_API_KEY                        │ │  │
│  │  │     - units=metric                                     │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                      ↓                                         │  │
│  │  External API: OpenWeatherMap                                 │  │
│  │  https://api.openweathermap.org/data/2.5/weather             │  │
│  │                      ↓                                         │  │
│  │  Returns JSON with:                                           │  │
│  │  {                                                            │  │
│  │    "main": {                                                  │  │
│  │      "temp": 24,          ← Temperature                       │  │
│  │      "humidity": 45       ← Humidity                          │  │
│  │    },                                                         │  │
│  │    "weather": [{                                              │  │
│  │      "description": "clear skies"                             │  │
│  │    }],                                                        │  │
│  │    "wind": {                                                  │  │
│  │      "speed": 3.2        ← Wind speed                         │  │
│  │    },                                                         │  │
│  │    "name": "Pune",        ← City                              │  │
│  │    "sys": {                                                   │  │
│  │      "country": "IN"      ← Country                           │  │
│  │    }                                                          │  │
│  │  }                                                            │  │
│  │                      ↓                                         │  │
│  │  Format Response:                                             │  │
│  │  "It's 24°C in Pune, IN today with clear skies.              │  │
│  │   Humidity is 45% and wind speed is 3.2 m/s."                │  │
│  │                      ↓                                         │  │
│  │  Agent returns formatted response                             │  │
│  │                      ↓                                         │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  main.py - Return Response                             │ │  │
│  │  │  ChatResponse(response: str)                           │ │  │
│  │  │  Status: 200 OK                                        │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  Network Response: JSON                                              │
│  {                                                                   │
│    "response": "It's 24°C in Pune, IN today with clear skies..."   │
│  }                                                                   │
│                          ↓                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  REACT FRONTEND                                              │  │
│  │  api.js - sendQuery() receives response                      │  │
│  │  App.jsx - Updates state with response                       │  │
│  │  Renders message: "It's 24°C in Pune, IN today..."          │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  Chat History (Messages Array):                        │ │  │
│  │  │  [                                                      │ │  │
│  │  │    {                                                    │ │  │
│  │  │      type: "user",                                      │ │  │
│  │  │      text: "What's the weather in Pune?"               │ │  │
│  │  │    },                                                   │ │  │
│  │  │    {                                                    │ │  │
│  │  │      type: "assistant",                                │ │  │
│  │  │      text: "It's 24°C in Pune, IN today..."            │ │  │
│  │  │    }                                                    │ │  │
│  │  │  ]                                                      │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  User sees response in chat bubble                           │  │
│  │  ✓ Can ask next question                                    │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Sequence

```
1. USER INPUT
   │
   ├─→ "What's the weather in Pune?"
   │
2. FRONTEND (React)
   │
   ├─→ Updates query state
   ├─→ Calls api.sendQuery(query)
   │
3. API CALL (Fetch)
   │
   ├─→ POST /chat
   ├─→ Headers: Content-Type: application/json
   ├─→ Body: { query: "What's the weather in Pune?" }
   │
4. BACKEND (FastAPI)
   │
   ├─→ Receives at POST /chat
   ├─→ Validates with ChatRequest schema
   ├─→ Calls agent.process_query(query)
   │
5. LANGCHAIN AGENT
   │
   ├─→ ChatGroq LLM analyzes query
   ├─→ Decides: "Need to call weather_tool"
   ├─→ Calls: weather_tool(city_name="Pune")
   │
6. WEATHER TOOL
   │
   ├─→ Receives city_name="Pune"
   ├─→ Makes API call to OpenWeatherMap
   ├─→ URL: https://api.openweathermap.org/data/2.5/weather
   ├─→ Params: q=Pune, appid=KEY, units=metric
   │
7. EXTERNAL API (OpenWeatherMap)
   │
   ├─→ Returns JSON with weather data
   ├─→ temperature, description, humidity, wind_speed
   │
8. WEATHER TOOL FORMATTING
   │
   ├─→ Parses JSON response
   ├─→ Formats string: "It's 24°C in Pune..."
   ├─→ Returns formatted string
   │
9. AGENT PROCESSING
   │
   ├─→ Receives weather string from tool
   ├─→ Returns to FastAPI endpoint
   │
10. FASTAPI RESPONSE
    │
    ├─→ Wraps in ChatResponse schema
    ├─→ Returns: { "response": "It's 24°C in Pune..." }
    │
11. FRONTEND DISPLAY
    │
    ├─→ api.sendQuery() receives response
    ├─→ Updates messages state
    ├─→ Renders message in chat
    │
12. USER SEES
    │
    └─→ "It's 24°C in Pune, IN today with clear skies..."
```

---

## 🔄 Component Interaction

```
┌─────────────────────────────────────────────────────────────────┐
│                        App.jsx (React)                          │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ State:                                                     │ │
│  │ • query: string                                            │ │
│  │ • messages: array                                          │ │
│  │ • loading: boolean                                         │ │
│  │ • error: string                                            │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌─────────────────┐      ┌──────────────────┐               │
│  │  Input Form     │      │  Message Display │               │
│  │  (Text + Button)│ ──→  │  (Chat History)  │               │
│  └─────────────────┘      └──────────────────┘               │
│           │                                                    │
│           ├─→ handleSend() ─→ setLoading(true)               │
│           │                                                    │
│           ├─→ api.sendQuery(query)                           │
│           │                                                    │
│           ├─→ setMessages(prev + response)                   │
│           │                                                    │
│           └─→ setLoading(false)                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                        api.js (Fetch)                           │
│  sendQuery(query) {                                            │
│    fetch(POST /chat)                                           │
│      .then(response => response.json())                        │
│      .catch(error => throw error)                             │
│  }                                                              │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                    FastAPI (main.py)                            │
│  @app.post("/chat")                                            │
│  def chat(request: ChatRequest):                              │
│    response_text = process_query(request.query)               │
│    return ChatResponse(response=response_text)                 │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Agent (agent.py)                              │
│  process_query(query):                                          │
│    1. Create ChatGroq LLM                                      │
│    2. Create LangChain Agent                                   │
│    3. agent.run(query)                                         │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│               LangChain Agent (ZERO_SHOT)                       │
│  1. Analyze query with Groq LLM                                │
│  2. Decide which tool to use                                   │
│  3. Call weather_tool(city_name)                               │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│            Weather Tool (tools/weather_tool.py)                 │
│  @tool                                                          │
│  def weather_tool(city_name):                                  │
│    return get_weather(city_name)                               │
└─────────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│        OpenWeatherMap API (External)                            │
│  GET /data/2.5/weather?q={city}&appid={key}&units=metric      │
└─────────────────────────────────────────────────────────────────┘
                             ↓
                    [Response Chain Back]
```

---

## 📁 File Dependency Graph

```
Frontend Entry
    │
    └─→ index.html
        │
        └─→ main.jsx
            │
            └─→ App.jsx
                ├─→ App.css (styling)
                │
                └─→ api.js
                    │
                    └─→ Backend API
                        (POST /chat)

Backend Entry
    │
    └─→ app/main.py
        │
        ├─→ app/schemas.py (models)
        ├─→ app/config.py (env vars)
        │
        └─→ app/agent.py
            ├─→ app/config.py (GROQ_API_KEY)
            │
            └─→ app/tools/weather_tool.py
                └─→ app/config.py (OPENWEATHER_API_KEY)
```

---

## 🔐 Environment Flow

```
.env file (user creates)
├─→ GROQ_API_KEY
│   ├─→ config.py (loads via python-dotenv)
│   │   └─→ agent.py (ChatGroq uses it)
│   │       └─→ Groq API authenticated
│   │
│   └─→ Encrypted in environment

└─→ OPENWEATHER_API_KEY
    ├─→ config.py (loads via python-dotenv)
    │   └─→ weather_tool.py (OpenWeatherMap uses it)
    │       └─→ OpenWeatherMap API authenticated
    │
    └─→ Encrypted in environment

NOTE: .env NOT in git (protected by .gitignore)
```

---

## 🚀 Deployment Architecture

```
Production Environment
┌──────────────────────────────────────────────────────────┐
│                                                            │
│  Frontend Deployment (e.g., Vercel)                       │
│  ┌────────────────────────────────────────────────────┐  │
│  │ React + Vite Bundle                                │  │
│  │ Static files in CDN                                │  │
│  │ Serves to: https://sanchai.example.com            │  │
│  └────────────────────────────────────────────────────┘  │
│           │                                                 │
│           ├─→ API calls to Backend                        │
│           │                                                 │
│  Backend Deployment (e.g., Railway)                        │
│  ┌────────────────────────────────────────────────────┐  │
│  │ FastAPI + Uvicorn Container                        │  │
│  │ Runs at: https://api.sanchai.example.com          │  │
│  │                                                      │  │
│  │ Environment Variables:                             │  │
│  │ • GROQ_API_KEY (from Railway secrets)             │  │
│  │ • OPENWEATHER_API_KEY (from Railway secrets)      │  │
│  └────────────────────────────────────────────────────┘  │
│           │                                                 │
│           ├─→ Calls to Groq API                          │
│           ├─→ Calls to OpenWeatherMap API                │
│           │                                                 │
│  External APIs                                             │
│  ┌────────────────────────────────────────────────────┐  │
│  │ Groq API: api.groq.com                            │  │
│  │ OpenWeatherMap: api.openweathermap.org             │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
└──────────────────────────────────────────────────────────┘
```

---

## 🎯 State Management (Frontend)

```
Initial State:
{
  query: "",
  messages: [],
  loading: false,
  error: ""
}

User Typing:
{
  query: "What's the weather...",  ← Updated
  messages: [],
  loading: false,
  error: ""
}

User Clicks Send:
{
  query: "",  ← Reset
  messages: [{type: "user", text: "What's..."}],  ← Added
  loading: true,  ← Set
  error: ""
}

Response Received:
{
  query: "",
  messages: [
    {type: "user", text: "What's..."},
    {type: "assistant", text: "It's 24°C..."}  ← Added
  ],
  loading: false,  ← Reset
  error: ""
}

Error Occurred:
{
  query: "",
  messages: [
    {type: "user", text: "What's..."},
    {type: "error", text: "Error: ..."}  ← Added
  ],
  loading: false,
  error: "Connection failed"  ← Set
}
```

---

## 📈 Request/Response Cycle Timeline

```
T0ms   │ User clicks "Send" button
       │
T1ms   │ handleSend() executes
       │ ├─ setQuery("")
       │ ├─ setLoading(true)
       │ └─ Call api.sendQuery()
       │
T2ms   │ fetch() request starts
       │ POST http://localhost:8000/chat
       │ Content-Type: application/json
       │ Body: {query: "What's the weather in Pune?"}
       │
T5ms   │ Request reaches FastAPI server
       │ main.py processes request
       │ Validates with Pydantic
       │
T10ms  │ agent.process_query() called
       │ ChatGroq LLM initialized
       │
T15ms  │ Groq API call (LLM thinking)
       │ "What tool should I use?"
       │
T50ms  │ Groq responds: Use weather_tool
       │ weather_tool(city_name="Pune") called
       │
T52ms  │ OpenWeatherMap API called
       │ https://api.openweathermap.org...
       │
T100ms │ OpenWeatherMap responds
       │ JSON with temp, humidity, etc.
       │
T102ms │ Response formatted
       │ "It's 24°C in Pune..."
       │
T103ms │ FastAPI returns response
       │ Status: 200
       │ Body: {response: "It's 24°C..."}
       │
T105ms │ fetch().then() processes response
       │ setMessages() updates state
       │ setLoading(false)
       │
T110ms │ React re-renders
       │ Message appears in chat
       │ User sees response
```

---

## ✅ All Components Working Together

```
┌────────────────────────────────────────────────────────────────┐
│                    COMPLETE SYSTEM                             │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  UI Layer          │  Communication  │  Processing  │  Data    │
│  ─────────────────┼─────────────────┼──────────────┼──────    │
│  React Input      │  POST /chat     │  FastAPI     │  Groq   │
│  Message Display  │  JSON Format    │  LangChain   │  OpenWM │
│  Error Messages   │  fetch() API    │  Agent       │          │
│                   │  CORS Enabled   │  Tool Call   │          │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

**Diagram Generated**: December 18, 2025  
**Project**: SanchAI Analytics Weather Chatbot  
**Author**: Vaishnavi Lawate
