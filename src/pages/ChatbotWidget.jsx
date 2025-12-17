import { useState } from "react";

function ChatbotWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="chatbot-widget">
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬 Chat with AI
      </button>

      {open && (
        <div className="chat-window">
          <h4>AI Support Agent</h4>
          <div className="chat-body">
            <p>Hi Ujjwal! How can I help you today?</p>
            {/* You can integrate real chatbot API here */}
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatbotWidget;
