import { useState, useEffect, useRef } from "react";
import { sendQuery } from "./api";
import "./App.css";

const QUICK_CITIES = ["London", "New York", "Tokyo", "Sydney", "Paris", "Dubai"];

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteWeatherCities");
    return saved ? JSON.parse(saved) : [];
  });
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("weatherAppDarkMode");
    return saved ? JSON.parse(saved) : true; // Default to dark mode
  });
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const saveFavorites = (newFavorites) => {
    setFavorites(newFavorites);
    localStorage.setItem("favoriteWeatherCities", JSON.stringify(newFavorites));
  };

  const addFavorite = (city) => {
    if (!favorites.includes(city) && city.trim()) {
      const newFavorites = [...favorites, city];
      saveFavorites(newFavorites);
    }
  };

  const removeFavorite = (city) => {
    const newFavorites = favorites.filter((fav) => fav !== city);
    saveFavorites(newFavorites);
  };

  const handleQuickCity = async (city) => {
    const weatherQuery = `What's the weather in ${city}?`;
    await executeQuery(weatherQuery);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    await executeQuery(query);
  };

  const executeQuery = async (queryText) => {
    const userMessage = queryText;
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setQuery("");
    setError("");
    setShowSuggestions(false);
    setLoading(true);

    try {
      const response = await sendQuery(userMessage);
      setMessages((prev) => [...prev, { type: "assistant", text: response }]);
      
      // Try to extract city name and add to favorites
      const cityMatch = userMessage.match(/in\s+([A-Za-z\s]+)\?/i);
      if (cityMatch) {
        addFavorite(cityMatch[1].trim());
      }
    } catch (err) {
      setError(err.message);
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          text: `Error: ${err.message}`,
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  const getWeatherEmoji = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes("cloud")) return "☁️";
    if (lowerText.includes("rain")) return "🌧️";
    if (lowerText.includes("sunny") || lowerText.includes("clear")) return "☀️";
    if (lowerText.includes("snow")) return "❄️";
    if (lowerText.includes("wind")) return "💨";
    if (lowerText.includes("fog")) return "🌫️";
    if (lowerText.includes("thunder") || lowerText.includes("storm")) return "⛈️";
    return "🌤️";
  };

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <div className="chat-container">
          <div className="header">
            <div className="header-content">
              <h1>🌦️ Weather Assistant</h1>
              <p className="subtitle">Your personal weather companion</p>
            </div>
            <button 
              className="theme-toggle"
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                localStorage.setItem("weatherAppDarkMode", JSON.stringify(!isDarkMode));
              }}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? "☀️" : "🌙"}
            </button>
          </div>

          <div className="messages">
            {messages.length === 0 ? (
              <div className="welcome-section">
                <div className="welcome-icon">🌍</div>
                <h2>Welcome to Weather Assistant</h2>
                <p>Get instant weather updates for any city in the world</p>
                
                <div className="quick-actions">
                  <h3>Quick Cities</h3>
                  <div className="quick-buttons">
                    {QUICK_CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => handleQuickCity(city)}
                        className="quick-btn"
                        disabled={loading}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                {favorites.length > 0 && (
                  <div className="favorites-section">
                    <h3>⭐ Your Favorites</h3>
                    <div className="favorite-buttons">
                      {favorites.map((city) => (
                        <div key={city} className="favorite-item">
                          <button
                            onClick={() => handleQuickCity(city)}
                            className="favorite-btn"
                            disabled={loading}
                          >
                            {city}
                          </button>
                          <button
                            onClick={() => removeFavorite(city)}
                            className="remove-favorite"
                            title="Remove from favorites"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="example-queries">
                  <p className="examples-title">Try asking:</p>
                  <ul className="examples-list">
                    <li>"What's the weather in Mumbai?"</li>
                    <li>"Tell me today's weather in Berlin"</li>
                    <li>"How's the weather in Singapore?"</li>
                  </ul>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, idx) => (
                  <div key={idx} className={`message ${msg.type}`}>
                    <div className="message-wrapper">
                      {msg.type === "assistant" && (
                        <span className="message-icon">
                          {getWeatherEmoji(msg.text)}
                        </span>
                      )}
                      <div className="message-content">
                        <span className="label">
                          {msg.type === "user" ? "You" : msg.type === "error" ? "Error" : "Assistant"}
                        </span>
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="message loading">
                    <div className="message-wrapper">
                      <span className="message-icon loading-icon">🔄</span>
                      <div className="message-content">
                        <span className="label">Assistant</span>
                        <p>Fetching weather data...</p>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          <form onSubmit={handleSend} className="input-form">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about weather in any city..."
              disabled={loading}
              className="input"
              autoFocus
            />
            <button type="submit" disabled={loading || !query.trim()} className="send-btn">
              {loading ? "⏳" : "→"}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}
        </div>
      </div>
    </div>
  );
}

export default App;
