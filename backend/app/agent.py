from langchain_groq import ChatGroq
from langchain.tools import tool
from langchain_core.messages import HumanMessage
from app.config import GROQ_API_KEY
from app.tools.weather_tool import get_weather
import re
import json


@tool
def weather_tool(city_name: str) -> str:
    """
    Gets current weather information for a given city.
    Use this tool when the user asks about weather in a specific city.
    The input should be the city name.
    """
    return get_weather(city_name)


def process_query(query: str) -> str:
    """
    Processes a user query using the Groq LLM with tool calling.
    
    Args:
        query: User's natural language query
        
    Returns:
        Response as a string
    """
    try:
        llm = ChatGroq(
            model="openai/gpt-oss-20b",
            temperature=0,
            groq_api_key=GROQ_API_KEY
        )
        
        # Create a simple prompt for the LLM
        system_prompt = """You are a helpful weather assistant. 
When a user asks about weather, extract the city name and use the get_weather tool to fetch the current weather.

If the user asks about weather, respond with:
TOOL: get_weather
CITY: [city name]

Otherwise, just answer the question directly."""
        
        # First, let the LLM decide if it needs to call a tool
        messages = [
            HumanMessage(content=f"{system_prompt}\n\nUser question: {query}")
        ]
        
        response = llm.invoke(messages)
        response_text = response.content.strip()
        
        # Check if the response indicates we should use the tool
        if "TOOL: get_weather" in response_text or "get_weather" in response_text.lower():
            # Extract city name
            city_match = re.search(r"CITY:\s*([^,\n]+)", response_text)
            if city_match:
                city = city_match.group(1).strip()
                # Call the weather tool
                weather_result = get_weather(city)
                return weather_result
            else:
                # Try to extract city from the original query
                words = query.lower().split()
                possible_cities = []
                for i, word in enumerate(words):
                    if word in ["in", "of", "for"] and i + 1 < len(words):
                        possible_cities.append(words[i + 1])
                
                if possible_cities:
                    city = possible_cities[0].capitalize()
                    weather_result = get_weather(city)
                    return weather_result
        
        # If no tool call needed, return the LLM response
        return response_text
        
    except Exception as e:
        return f"Error processing query: {str(e)}"
