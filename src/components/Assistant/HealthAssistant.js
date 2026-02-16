// components/Assistant/HealthAssistant.js
import React, { useState, useRef, useEffect } from 'react';
import './HealthAssistant.css';

const HealthAssistant = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your HealthGuard AI assistant. How can I help you today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    "What's my health score?",
    "Any medication reminders?",
    "Schedule appointment",
    "Check symptoms"
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on your recent data, your health score is 78/100. Good job!",
        "Your next medication (Atorvastatin) is due at 8:00 PM today.",
        "I can help you schedule an appointment. Which specialist would you like to see?",
        "Please describe your symptoms and I'll analyze them for you."
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const aiMessage = { 
        id: Date.now() + 1, 
        text: randomResponse, 
        sender: 'ai' 
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="health-assistant">
      <div className="assistant-header">
        <div className="assistant-avatar">🤖</div>
        <div>
          <h3>HealthGuard AI Assistant</h3>
          <span className="status">Online • Ready to help</span>
        </div>
      </div>

      <div className="chat-container">
        <div className="messages">
          {messages.map(msg => (
            <div 
              key={msg.id} 
              className={`message ${msg.sender === 'user' ? 'user-message' : 'ai-message'}`}
            >
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="quick-questions">
          <p>Quick questions:</p>
          <div className="quick-buttons">
            {quickQuestions.map((q, idx) => (
              <button 
                key={idx} 
                className="quick-btn"
                onClick={() => handleQuickQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your health..."
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend} disabled={!input.trim()}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};