const ChatMessage = ({ message, sender, timeSent }) => (
  <div className={`chat-message ${sender}`}>
    {sender === "user" ? (
      <div className="user-icon">
        <i className="fas fa-user"></i>
      </div>
    ) : sender === "bot" ? (
      <div className="bot-icon">
        <i className="fas fa-robot"></i>
      </div>
    ) : null}
    <p>{message}</p>
    <p className="time">{timeSent}</p>
  </div>
);

export default ChatMessage