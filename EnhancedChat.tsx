import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Mic, MicOff, Search, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getInsuranceResponse, getSamplePrompts } from "@/services/insuranceAI";

interface EnhancedChatProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const EnhancedChat = ({ isOpen, onToggle }: EnhancedChatProps) => {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your Prudential insurance assistant. I can help you with plan comparisons, claims processing, premium information, and coverage details. What would you like to know about today?", isBot: true }
  ]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (text?: string) => {
    const messageText = text || message;
    if (!messageText.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), text: messageText, isBot: false }]);
    setMessage("");
    setIsTyping(true);

    // Get intelligent response from insurance AI
    setTimeout(() => {
      const response = getInsuranceResponse(messageText);
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: response,
        isBot: true 
      }]);
      setIsTyping(false);
    }, 1000);
  };

  const handlePromptClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start recording logic here
      console.log("Starting voice recording...");
    } else {
      // Stop recording logic here
      console.log("Stopping voice recording...");
    }
  };

  const filteredPrompts = getSamplePrompts(searchQuery);

  return (
    <>
      {/* Chat Toggle Button */}
      <Button
        variant="default"
        size="icon"
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-glow hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 ${isOpen ? 'hidden' : 'flex'}`}
        onClick={onToggle}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 w-96 h-[600px] bg-white rounded-2xl shadow-elegant border overflow-hidden z-50 animate-slide-in">
          {/* Header */}
          <div className="bg-gradient-primary text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageCircle className="w-6 h-6" />
              <h3 className="font-semibold">Prudential Assistant</h3>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={onToggle}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Search Bar */}
          <div className="p-4 border-b bg-primary-light/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search prompts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Sample Prompts */}
          <div className="p-4 border-b bg-gradient-subtle max-h-32 overflow-y-auto">
            <p className="text-sm font-medium text-muted-foreground mb-2">Quick Questions:</p>
            <div className="flex flex-wrap gap-2">
              {filteredPrompts.slice(0, 4).map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs py-1 px-2 h-auto hover:bg-primary hover:text-white border-primary/20"
                  onClick={() => handlePromptClick(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto h-80 bg-gradient-subtle">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex items-start gap-2 ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                {msg.isBot && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center mt-1">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-2xl ${
                    msg.isBot
                      ? 'bg-primary-light text-primary border border-primary/20'
                      : 'bg-primary text-white shadow-card'
                  }`}
                >
                  <div 
                    className="text-sm whitespace-pre-line"
                    dangerouslySetInnerHTML={{
                      __html: msg.text
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/• /g, '• ')
                        .replace(/✓ /g, '<span style="color: #10b981;">✓ </span>')
                    }}
                  />
                </div>
                {!msg.isBot && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center mt-1">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="mb-4 flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-primary-light text-primary border border-primary/20 p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Input
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="pr-12 border-primary/20 focus:border-primary"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className={`absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8 ${
                    isRecording ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                  }`}
                  onClick={toggleRecording}
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
              </div>
              <Button
                variant="default"
                size="icon"
                className="w-10 h-10 rounded-full"
                onClick={() => handleSendMessage()}
                disabled={!message.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};