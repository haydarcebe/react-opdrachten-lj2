function Message({ text, date }) {
  return (
    <article className="message">
      <p className="message__text">{text}</p>
      <small className="message__date">{date}</small>
    </article>
  );
}

export default Message;