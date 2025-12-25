import requests
from app.config import OPENWEATHER_API_KEY

# City mappings for cities not in OpenWeatherMap or alternative suggestions
# Maps user input to cities available in OpenWeatherMap API
CITY_MAPPING = {
    # Nanded is not in OpenWeatherMap, suggest nearby Nagpur
    "nanded": {
        "fallback": "Nagpur,IN",
        "message": "Nanded is not available in the weather database. Showing weather for nearby Nagpur instead."
    },
    # Indian cities (with country code)
    "nagpur": "Nagpur,IN",
    "pune": "Pune,IN",
    "mumbai": "Mumbai,IN",
    "delhi": "Delhi,IN",
    "bangalore": "Bangalore,IN",
    "hyderabad": "Hyderabad,IN",
    "kolkata": "Kolkata,IN",
    "ahmedabad": "Ahmedabad,IN",
    "chennai": "Chennai,IN",
    "jaipur": "Jaipur,IN",
    "lucknow": "Lucknow,IN",
}


def get_weather(city_name: str) -> str:
    """
    Fetches current weather for a given city using OpenWeatherMap API.
    
    Args:
        city_name: Name of the city (e.g., "London" or "Nanded, India")
        
    Returns:
        Formatted weather string with temperature, description, and humidity
    """
    try:
        # Clean up the city name
        query = city_name.strip()
        fallback_message = None
        
        # Check city mapping for known cities
        city_lower = query.lower().split(",")[0].strip()
        if city_lower in CITY_MAPPING:
            mapping = CITY_MAPPING[city_lower]
            if isinstance(mapping, dict):
                # Has fallback suggestion
                fallback_message = mapping["message"]
                query = mapping["fallback"]
            else:
                # Direct mapping (just city code)
                if "," not in query:
                    query = mapping
        
        url = "https://api.openweathermap.org/data/2.5/weather"
        params = {
            "q": query,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric"
        }
        
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        
        data = response.json()
        
        temperature = data["main"]["temp"]
        description = data["weather"][0]["description"]
        humidity = data["main"]["humidity"]
        wind_speed = data["wind"]["speed"]
        city = data["name"]
        country = data["sys"]["country"]
        
        weather_string = (
            f"It's {temperature}°C in {city}, {country} today with {description}. "
            f"Humidity is {humidity}% and wind speed is {wind_speed} m/s."
        )
        
        # Add fallback message if city was substituted
        if fallback_message:
            weather_string = f"{fallback_message}\n\n{weather_string}"
        
        return weather_string
        
    except requests.exceptions.RequestException as e:
        error_msg = str(e)
        if "404" in error_msg:
            return f"City '{city_name}' not found. Try a major city name like 'London', 'New York', 'Nagpur', etc."
        return f"Error fetching weather data: {error_msg}"
    except KeyError as e:
        return f"Error parsing weather data: Missing field {str(e)}"
    except Exception as e:
        return f"Unexpected error: {str(e)}"
