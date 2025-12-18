from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import ChatRequest, ChatResponse
from app.agent import process_query

app = FastAPI(
    title="SanchAI Analytics - Weather API",
    description="Weather query API powered by Groq LLM",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    Processes user weather query using LangChain agent with Groq LLM.
    
    Request body:
    {
        "query": "What's the weather in Pune?"
    }
    
    Response:
    {
        "response": "It's 24°C in Pune, IN today with clear skies..."
    }
    """
    response_text = process_query(request.query)
    return ChatResponse(response=response_text)
