import { useState } from "react";

function MessageBoard() {
  //สร้างกล่องเก็บข้อความ
  const [messages, setMessages] = useState(["Hello all ! This is first message."]);
  
  //สร้างกระดาษทด เก็บสิ่งที่ user พิมพ์
  const [textInput, setTextInput] =useState("");

// logic ฟังก์ชั่นการทำงาน

//ฟังก์ชั่น เพิ่มข้อความ

const handleSendMessage = () => {
  //ข้อความเก่า ต่อ ข้อความใหม่ จาก textInput
  const newMessage =[...messages, textInput];

  // อัพเดทกล่องข้อความ
  setMessages(newMessage);

  //พิมพืเสร็จแล้ว ล้างช่อง input ให้ว่าง
  setTextInput("");
};

//ฟังก์ชั่น ลบข้อความ

const handleDeleteMessage = (indexToRemove) => {
  // copy เพื่อไม่แก้ต้นฉบับ
const copiedMessage = [...messages]

//ลบชื่อออก .splice ตำแหน่ง, จำนวน
copiedMessage.splice(indexToRemove, 1)

//ลบแล้วก็อัพเดท
setMessages(copiedMessage)
}

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={textInput}
            onChange={(event) => setTextInput(event.target.value)}
          />
        </label>
        <button className="submit-message-button"
        onClick= {handleSendMessage}>Submit</button>
      </div>

      <div className="board">

        {messages.map((item, index) => (
        <div key={index} className="message">
          <h1>{item}</h1>
          <button className="delete-button"
          onClick={() => handleDeleteMessage(index)}>x</button>
        </div>
        ))}
      </div>
    </div>
  );
}


export default MessageBoard;
