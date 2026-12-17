import Message from "./Message.jsx";

function MessageList({ messages }) {
  if (messages.length === 0) {
    return <p className="empty">Nog geen berichten. Plaats de eerste!</p>;
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <Message key={message.id} text={message.text} date={message.date} />
      ))}
    </div>
  );
}

export default MessageList;