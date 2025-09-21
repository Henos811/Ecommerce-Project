import ChatMessage from "./ChatMessage";
const ChatMessages = ({ chatMessages, isLoading }) => {
  return (
    <>
      {chatMessages.map((msg) => (
        <ChatMessage key={msg.id} message={msg.message} sender={msg.sender} timeSent={msg.timeSent} />
      ))}

      {isLoading && (
        <div className="chat-message bot">
          <div className="bot-icon">
            <i className="fas fa-robot"></i>
          </div>
          <p>Bot is typing...</p>
        </div>
      )}
    </>
  );
};

export default ChatMessages;
