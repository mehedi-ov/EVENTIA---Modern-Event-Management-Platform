import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Lightbulb, TrendingUp, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AIEventPlanner = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI Event Planning Assistant. I can help you with venue suggestions, pricing strategies, marketing ideas, and more. What kind of event are you planning?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage) => {
    // Simulate AI response generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const responses = {
      'venue': {
        content: "Based on your event type, here are some venue suggestions:\n\n🎪 **Large Events (500+ attendees):**\n• Convention Centers - Professional, scalable\n• Outdoor Parks - Natural, spacious\n• Sports Arenas - High capacity, great amenities\n\n🏛️ **Medium Events (100-500 attendees):**\n• Hotel Conference Rooms - All-inclusive\n• Art Galleries - Creative, inspiring\n• Rooftop Venues - Stunning views\n\n💼 **Small Events (<100 attendees):**\n• Co-working Spaces - Modern, flexible\n• Restaurants - Built-in catering\n• Community Centers - Affordable, versatile",
        suggestions: ['Check availability', 'Compare pricing', 'View photos']
      },
      'pricing': {
        content: "Here's a smart pricing strategy for your event:\n\n💰 **Tiered Pricing Structure:**\n• **Early Bird** (First 20%): 30% discount to drive initial sales\n• **Regular** (Next 60%): Standard pricing\n• **Last Minute** (Final 20%): 15% premium for urgency\n\n🎫 **Ticket Type Recommendations:**\n• **General Admission:** $75 - Base experience\n• **VIP:** $150 - Premium perks + early access\n• **Group (4+):** $60 each - Encourage group sales\n\n📈 **Dynamic Pricing Tips:**\n• Increase prices when 70% sold out\n• Offer student/military discounts\n• Bundle with merchandise for premium tiers",
        suggestions: ['Set up tiers', 'Analyze competitors', 'Create discount codes']
      },
      'marketing': {
        content: "Let me suggest a comprehensive marketing plan:\n\n📱 **Digital Marketing Strategy:**\n• **Social Media:** Instagram & TikTok for visual content\n• **Email Campaigns:** 3-part sequence (announcement, reminder, last chance)\n• **Influencer Partnerships:** Micro-influencers in your niche\n\n🎯 **Target Audience Approach:**\n• **Students:** Campus partnerships + student discounts\n• **Professionals:** LinkedIn ads + corporate packages\n• **Enthusiasts:** Niche forums + community groups\n\n📊 **Timeline Recommendations:**\n• **8 weeks out:** Teaser campaign\n• **4 weeks out:** Main launch\n• **2 weeks out:** Push notifications\n• **48 hours out:** Final countdown",
        suggestions: ['Create social media plan', 'Set up email sequence', 'Design promotional materials']
      },
      'default': {
        content: "I'd love to help you plan an amazing event! Could you tell me more about:\n\n• What type of event are you hosting? (concert, conference, workshop, etc.)\n• Expected number of attendees?\n• Your target audience?\n• Budget range?\n• Any specific challenges you're facing?\n\nWith this information, I can provide tailored recommendations for venues, pricing, marketing, and logistics!",
        suggestions: ['Share event details', 'Get venue suggestions', 'Plan marketing strategy']
      }
    };

    const lowerMessage = userMessage.toLowerCase();
    let responseKey = 'default';

    if (lowerMessage.includes('venue') || lowerMessage.includes('location')) {
      responseKey = 'venue';
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('ticket')) {
      responseKey = 'pricing';
    } else if (lowerMessage.includes('market') || lowerMessage.includes('promote') || lowerMessage.includes('advertise')) {
      responseKey = 'marketing';
    }

    return responses[responseKey];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const aiResponse = await generateAIResponse(inputMessage);
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse.content,
        suggestions: aiResponse.suggestions,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      toast.error('Failed to get AI response');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  const quickQuestions = [
    "Suggest venues for 200 people",
    "What's a good pricing strategy?",
    "How to market my event?",
    "Help with event timeline"
  ];

  return (
    <div className="bg-glass-dark rounded-2xl p-6 neon-border h-[600px] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-2xl flex items-center justify-center">
          <Bot className="w-6 h-6 text-dark-bg" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">AI Event Planner</h2>
          <p className="text-gray-400 text-sm">Get expert advice for your event</p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              message.type === 'user' 
                ? 'bg-gold-accent text-dark-bg' 
                : 'bg-neon-cyan text-dark-bg'
            }`}>
              {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              message.type === 'user'
                ? 'bg-gold-accent/20 text-white'
                : 'bg-dark-bg border border-white/10 text-gray-300'
            }`}>
              <div className="whitespace-pre-line">{message.content}</div>
              
              {/* Suggestions */}
              {message.suggestions && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-1 bg-gold-accent/10 border border-gold-accent/30 text-gold-accent rounded-full text-sm hover:bg-gold-accent/20 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="text-xs text-gray-400 mt-2">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </motion.div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-neon-cyan rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-dark-bg" />
            </div>
            <div className="bg-dark-bg border border-white/10 rounded-2xl p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gold-accent rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gold-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gold-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div className="mb-4">
        <div className="text-sm text-gray-400 mb-2">Quick questions:</div>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setInputMessage(question)}
              className="px-3 py-2 bg-dark-bg border border-white/10 text-gray-300 rounded-xl text-sm hover:border-gold-accent/30 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="flex gap-3">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask about venues, pricing, marketing..."
          className="flex-1 p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan"
          disabled={isLoading}
        />
        <button
          onClick={handleSendMessage}
          disabled={!inputMessage.trim() || isLoading}
          className="px-6 py-3 bg-neon-cyan text-dark-bg font-semibold rounded-xl disabled:opacity-50 hover:shadow-neon-glow transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AIEventPlanner;