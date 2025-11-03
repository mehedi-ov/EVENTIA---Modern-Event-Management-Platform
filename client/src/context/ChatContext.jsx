import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { ref, onValue, push, set, serverTimestamp, off, query, orderByChild, limitToLast } from 'firebase/database';
import { rtdb } from '../config/firebase';
import { useAuth } from './AuthContext';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const [unreadCounts, setUnreadCounts] = useState({});
  const { currentUser, userProfile } = useAuth();

  // Listen to messages for active chat
  useEffect(() => {
    if (!activeChat || !currentUser) return;

    const messagesRef = ref(rtdb, `chats/${activeChat}/messages`);
    const messagesQuery = query(messagesRef, orderByChild('timestamp'), limitToLast(100));

    const unsubscribe = onValue(messagesQuery, (snapshot) => {
      const messagesData = snapshot.val();
      if (messagesData) {
        const formattedMessages = Object.entries(messagesData).map(([id, message]) => ({
          id,
          ...message
        }));
        setMessages(formattedMessages);
      } else {
        setMessages([]);
      }
    });

    return () => {
      off(messagesRef);
    };
  }, [activeChat, currentUser]);

  // Listen to typing indicators
  useEffect(() => {
    if (!activeChat || !currentUser) return;

    const typingRef = ref(rtdb, `chats/${activeChat}/typing`);
    
    const unsubscribe = onValue(typingRef, (snapshot) => {
      const typingData = snapshot.val();
      setTypingUsers(typingData || {});
    });

    return () => {
      off(typingRef);
    };
  }, [activeChat, currentUser]);

  const sendMessage = async (text) => {
    if (!activeChat || !currentUser || !text.trim()) return;

    try {
      const messagesRef = ref(rtdb, `chats/${activeChat}/messages`);
      const newMessageRef = push(messagesRef);
      
      await set(newMessageRef, {
        text: text.trim(),
        senderId: currentUser.uid,
        senderName: userProfile?.displayName || 'Anonymous',
        senderPhoto: userProfile?.photoURL || '',
        timestamp: serverTimestamp(),
        type: 'text'
      });

      // Clear typing indicator
      await set(ref(rtdb, `chats/${activeChat}/typing/${currentUser.uid}`), null);

    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const setTyping = async (isTyping) => {
    if (!activeChat || !currentUser) return;

    try {
      const typingRef = ref(rtdb, `chats/${activeChat}/typing/${currentUser.uid}`);
      
      if (isTyping) {
        await set(typingRef, {
          name: userProfile?.displayName || 'Someone',
          timestamp: Date.now()
        });
        
        // Auto-clear typing after 3 seconds
        setTimeout(() => {
          set(ref(rtdb, `chats/${activeChat}/typing/${currentUser.uid}`), null);
        }, 3000);
      } else {
        await set(typingRef, null);
      }
    } catch (error) {
      console.error('Error setting typing indicator:', error);
    }
  };

  const createEventChat = async (eventId, eventTitle) => {
    if (!currentUser) return null;

    try {
      const chatId = `event_${eventId}`;
      const chatRef = ref(rtdb, `chats/${chatId}`);
      
      // Initialize chat structure if it doesn't exist
      await set(chatRef, {
        id: chatId,
        eventId,
        title: `${eventTitle} Chat`,
        type: 'event',
        createdAt: serverTimestamp(),
        createdBy: currentUser.uid
      });

      return chatId;
    } catch (error) {
      console.error('Error creating event chat:', error);
      return null;
    }
  };

  const value = {
    activeChat,
    setActiveChat,
    messages,
    sendMessage,
    typingUsers,
    setTyping,
    createEventChat,
    unreadCounts
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};