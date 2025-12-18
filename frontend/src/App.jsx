import { useState } from "react";
import { sendQuery } from "./api";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    const userMessage = query;
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setQuery("");
    setError("");
    setLoading(true);

    try {
      const response = await sendQuery(userMessage);
      setMessages((prev) => [...prev, { type: "assistant", text: response }]);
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
    }
  };

  return (
    <div className="container">
      <div className="chat-container">
        <h1>Weather App</h1>
        <div className="messages">
          {messages.length === 0 ? (
            <div className="welcome">
              <p>Welcome! Ask me about the weather in any city.</p>
              <p className="examples">
                Try: "What's the weather in Pune?" or "Tell me today's weather in London"
              </p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.type}`}>
                <span className="label">{msg.type === "user" ? "You" : "Assistant"}</span>
                <p>{msg.text}</p>
              </div>
            ))
          )}
          {loading && (
            <div className="message loading">
              <span className="label">Assistant</span>
              <p>Fetching weather data...</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="input-form">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about weather..."
            disabled={loading}
            className="input"
          />
          <button type="submit" disabled={loading || !query.trim()} className="send-btn">
            {loading ? "Sending..." : "Send"}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
}

export default App;
