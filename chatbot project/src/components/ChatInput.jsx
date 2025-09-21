import { useState } from "react";


const ChatInput = ({ sendMessage }) => {
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (inputText.trim() === "") return;
    sendMessage(inputText);
    setInputText(""); // clear input after sending
  };

  return (
    <div className="chat-input__group">
      <input
        className="chat-input__field"
        type="text"
        placeholder="Type a message..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          } else if (e.key === "Escape") {
            setInputText("");
          }
        }}
      />
      <button onClick={handleSend} className="chat-input__button">
        <i className="fas fa-paper-plane" style={{ marginRight: "5px" }}></i>
        Send
      </button>
    </div>
  );
};

export default ChatInput;
