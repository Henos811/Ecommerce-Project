import { useState } from "react";
import { Chatbot } from "supersimpledev";
import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import dayjs from "dayjs";
import "./App.css";

const App = () => {
  const [chatMessages, setChatMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (inputText) => {
    // Add user message
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        timeSent: dayjs(dayjs().valueOf()).format("h:mma"),
      },
    ];
    setChatMessages(newChatMessages);

    setIsLoading(true);
    console.log(isLoading);

    // Get bot response asynchronously

    try {
      const response = await Chatbot.getResponseAsync(inputText);

      setChatMessages((prevMessages) => [
        ...prevMessages,
        {
          message: response,
          sender: "bot",
          id: crypto.randomUUID(),
          timeSent: dayjs(dayjs().valueOf()).format("h:mma"),
        },
      ]);
    } catch (error) {
      console.error("Error getting bot response:", error);
    } finally {
      setIsLoading(false);
    }

    console.log(isLoading);
  };

  return (
    <div className="chat-container">
      <ChatMessages chatMessages={chatMessages} isLoading={isLoading} />
      <ChatInput sendMessage={sendMessage} />
    </div>
  );
};

export default App;
