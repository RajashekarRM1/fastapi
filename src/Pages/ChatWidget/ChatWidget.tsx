import { useState } from "react";
import { MdChatBubbleOutline } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import "./ChatWidget.css";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const whatsappNumber = "918247582810";

  const sendToWhatsApp = () => {
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your name and phone number");
      return;
    }

    const text = `Hi, I am ${name}. My contact number is ${phone}.`;
    const url = `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=${encodeURIComponent(
      text
    )}&type=phone_number&app_absent=0`;

    window.open(url, "_blank");
  };

  return (
    <>
      {/* Floating Bubble */}
      <div className="chat-widget" onClick={() => setOpen(true)}>
        <MdChatBubbleOutline className="chat-icon" />
        <span className="chat-text">Chat with us</span>
      </div>

      {/* Popup */}
      {open && (
        <div className="chat-popup">
          <IoCloseOutline className="close-btn" onClick={() => setOpen(false)} />

          {!showForm ? (
            <>
              <p className="chat-title">
                Chat with OZLO to answer all of your questions about Zolo
              </p>

              <div className="bot-btn">🤖 OZLO, your virtual agent</div>

              <p className="sub-text">Connect to a Zolo agent via WhatsApp</p>

              <div className="whatsapp-btn" onClick={() => setShowForm(true)}>
                <FaWhatsapp className="wa-icon" /> Chat with us
              </div>
            </>
          ) : (
            <>
              <p className="chat-title">
                Looking for exciting offers with a comfortable stay?  
                We're just a text away.
              </p>

              <input
                type="text"
                className="input-box"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="tel"
                className="input-box"
                placeholder="Contact Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <div className="checkbox-row">
                <input type="checkbox" defaultChecked />
                <span>Notify me via Whatsapp</span>
              </div>

              <div className="whatsapp-btn big" onClick={sendToWhatsApp}>
                <FaWhatsapp className="wa-icon" /> Chat with us
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
