import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Users } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import Message from './Message';
import TypingIndicator from './TypingIndicator';
import EmojiPicker from './EmojiPicker';

const ChatInterface = ({ event, onClose }) => {
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  
  const { 
    messages, 
    sendMessage, 
    typingUsers, 
    setTyping,
    activeChat,
    setActiveChat
  } = useChat();
  
  const { currentUser } = useAuth();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Set active chat when component mounts
  useEffect(() => {
    if (event && !activeChat) {
      setActiveChat(`event_${event._id}`);
    }
  }, [event, activeChat, setActiveChat]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    await sendMessage(newMessage);
    setNewMessage('');
    setTyping(false);
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleInputChange = (e) => {
    setNewMessage(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
    
    // Set typing indicator
    if (e.target.value.trim()) {
      setTyping(true);
    } else {
      setTyping(false);
    }
  };

  const handleEmojiSelect = (emoji) => {
    setNewMessage(prev => prev + emoji.native);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  if (!event) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed bottom-4 right-4 w-96 h-[500px] bg-glass-dark rounded-2xl border border-gold-accent/30 shadow-2xl flex flex-col z-50"
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
          <div>
            <h3 className="font-semibold text-white">{event.title} Chat</h3>
            <p className="text-gray-400 text-sm">Live discussion</p>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <Message 
              key={message.id} 
              message={message} 
              isOwn={message.senderId === currentUser?.uid}
              showAvatar={index === 0 || messages[index - 1]?.senderId !== message.senderId}
            />
          ))}
        </AnimatePresence>

        <TypingIndicator typingUsers={typingUsers} currentUserId={currentUser?.uid} />
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={newMessage}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="w-full p-3 pr-12 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 resize-none focus:outline-none focus:border-gold-accent/50"
            rows={1}
            maxLength={500}
          />
          
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              😊
            </button>
            
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className="p-2 bg-gold-accent text-dark-bg rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Emoji Picker */}
        <AnimatePresence>
          {showEmojiPicker && (
            <EmojiPicker onEmojiSelect={handleEmojiSelect} onClose={() => setShowEmojiPicker(false)} />
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};

export default ChatInterface;