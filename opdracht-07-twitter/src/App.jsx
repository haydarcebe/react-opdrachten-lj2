import { useState } from "react";
import CreateMessage from "./components/CreateMessage.jsx";
import MessageList from "./components/MessageList.jsx";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();
    if (trimmed === "") return;

    const newMessage = {
      id: Date.now(),
      text: trimmed,
      date: new Date().toLocaleString("nl-NL"),
    };

    // Nieuwste bericht bovenaan
    setMessages([newMessage, ...messages]);
    setText("");
  }

  return (
    <div className="app">
      <h1>Twitter</h1>
      <CreateMessage text={text} setText={setText} onSubmit={handleSubmit} />
      <MessageList messages={messages} />
    </div>
  );
}

export default App;