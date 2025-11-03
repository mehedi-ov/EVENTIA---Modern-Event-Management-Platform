import { motion } from 'framer-motion';
import { format } from 'date-fns';

const Message = ({ message, isOwn, showAvatar }) => {
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    
    try {
      const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
      return format(date, 'HH:mm');
    } catch {
      return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      {showAvatar && !isOwn && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gold-accent to-neon-cyan flex items-center justify-center text-xs font-bold text-dark-bg">
          {message.senderName?.[0]?.toUpperCase() || 'U'}
        </div>
      )}
      
      {showAvatar && isOwn && <div className="w-8" />}

      {/* Message Content */}
      <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-[70%]`}>
        {showAvatar && !isOwn && (
          <span className="text-xs text-gray-400 mb-1 px-2">{message.senderName}</span>
        )}
        
        <div className={`px-4 py-2 rounded-2xl ${
          isOwn 
            ? 'bg-gold-accent text-dark-bg rounded-br-md' 
            : 'bg-white/10 text-white rounded-bl-md'
        }`}>
          <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>
        </div>
        
        <span className="text-xs text-gray-500 mt-1 px-2">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </motion.div>
  );
};

export default Message;