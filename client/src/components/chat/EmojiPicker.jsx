import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const EmojiPicker = ({ onEmojiSelect, onClose }) => {
  const emojiCategories = [
    {
      name: 'Smileys & People',
      emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳']
    },
    {
      name: 'Objects',
      emojis: ['🎪', '🎭', '🎨', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺', '🎸', '🎻', '🎲', '🎯', '🎳', '🎮', '🎰', '🚀', '🎉', '🎊', '🎈', '🎁', '🎫', '🏆', '🎖️', '🥇', '🥈', '🥉']
    },
    {
      name: 'Symbols',
      emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❤️‍🔥', '❤️‍🩹', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute bottom-full left-0 mb-2 w-full bg-dark-bg border border-white/20 rounded-xl shadow-2xl p-4"
    >
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-white font-semibold">Choose an emoji</h4>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="max-h-48 overflow-y-auto">
        {emojiCategories.map((category) => (
          <div key={category.name} className="mb-4">
            <h5 className="text-gray-400 text-sm font-medium mb-2">{category.name}</h5>
            <div className="grid grid-cols-8 gap-1">
              {category.emojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => onEmojiSelect({ native: emoji })}
                  className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded text-lg transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default EmojiPicker;