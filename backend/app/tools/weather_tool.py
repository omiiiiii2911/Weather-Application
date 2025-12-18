import requests
from app.config import OPENWEATHER_API_KEY


def get_weather(city_name: str) -> str:
    """
    Fetches current weather for a given city using OpenWeatherMap API.
    
    Args:
        city_name: Name of the city
        
    Returns:
        Formatted weather string with temperature, description, and humidity
    """
    try:
        url = "https://api.openweathermap.org/data/2.5/weather"
        params = {
            "q": city_name,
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
        
        return weather_string
        
    except requests.exceptions.RequestException as e:
        return f"Error fetching weather data: {str(e)}"
    except KeyError as e:
        return f"Error parsing weather data: Missing field {str(e)}"
    except Exception as e:
        return f"Unexpected error: {str(e)}"
