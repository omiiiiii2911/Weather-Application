const API_BASE_URL = "http://localhost:8000";

export const sendQuery = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    throw new Error(`Failed to fetch response: ${error.message}`);
  }
};
