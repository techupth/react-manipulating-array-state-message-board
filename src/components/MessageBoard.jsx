import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const handleNewMessageChange = (event) => {    
    setNewMessage(event.target.value);
    
  }

  const handleNewMessageSubmit = () => {
    if (newMessage.trim() !== "") {
      setMessages([...messages, newMessage]);
      setNewMessage("");      
    }
  };

  const handleDeleteMessage = (index) => {
    const newMessages = [...messages];
    newMessages.splice(index, 1);
    setMessages(messages.filter((_, i) => i !== index));
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            type="text"
            placeholder="Enter message here"
            value={newMessage}
            onChange={handleNewMessageChange}
          />
        </label>
        <button onClick={handleNewMessageSubmit} className="submit-message-button">Submit</button>
      </div>
      <div className="messages">
        {messages.map((message, index) => (
          <div key={index} className="message">
            <h1>{message}</h1>
            <button onClick={() => handleDeleteMessage(index)} className="delete-button">x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard
