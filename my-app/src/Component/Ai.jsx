import { useState } from "react";
import "../Styles/ai.css"; 
import axios from "axios";

const GeminiAIChat = () => {
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");

  const askComrade = async () => {
    if (!userInput.trim()) return;

    setResponse("Thinking...");
    try {
      const ans = await axios.post("http://localhost:3000/ask", { prompt: userInput });
      // backend returns plain text; display it directly
      setResponse(`Comrade AI: "${ans.data}"`);
    } catch (error) {
      console.error("AI request error:", error);
      setResponse("Sorry, I couldn't get a response from the AI service.");
    }
  };

  const shouldShowResponse = response && response.trim() !== ",";

  return (
    <div className="chat-container">
      <h2>Ask Comrade</h2>
      <div>
        <textarea
          id="userInput"
          placeholder="Type your question here..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button onClick={askComrade}>Submit</button>
      </div>
      {shouldShowResponse && (
        <div id="response" aria-live="polite">
          {response}
        </div>
      )}
    </div>
  );
};

export default GeminiAIChat;
