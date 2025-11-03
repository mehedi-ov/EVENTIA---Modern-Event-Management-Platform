import { motion, AnimatePresence } from 'framer-motion';

const TypingIndicator = ({ typingUsers, currentUserId }) => {
  const typingUsersArray = Object.entries(typingUsers)
    .filter(([userId]) => userId !== currentUserId)
    .map(([userId, data]) => data);

  if (typingUsersArray.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="flex items-center gap-3 text-gray-400 text-sm"
      >
        <div className="flex gap-1">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
            className="w-2 h-2 bg-gray-400 rounded-full"
          />
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
            className="w-2 h-2 bg-gray-400 rounded-full"
          />
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
            className="w-2 h-2 bg-gray-400 rounded-full"
          />
        </div>
        
        <span>
          {typingUsersArray.map(user => user.name).join(', ')}
          {typingUsersArray.length === 1 ? ' is' : ' are'} typing...
        </span>
      </motion.div>
    </AnimatePresence>
  );
};

export default TypingIndicator;