const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_API_URL = import.meta.env.VITE_OPENROUTER_API_URL;
const OPENROUTER_MODEL = import.meta.env.VITE_OPENROUTER_MODEL || 'meta-llama/llama-3.1-8b-instruct:free';

export const openRouterService = {
  // Get AI suggestions for event planning
  getEventSuggestions: async (userMessage, eventContext = {}) => {
    try {
      const prompt = `You are an expert event planning assistant. Help the user with their event planning needs.

Event Context:
- Type: ${eventContext.type || 'Not specified'}
- Category: ${eventContext.category || 'Not specified'}
- Attendees: ${eventContext.attendees || 'Not specified'}
- Budget: ${eventContext.budget || 'Not specified'}

User Question: ${userMessage}

Please provide helpful, specific, and actionable advice. Focus on:
1. Practical suggestions they can implement
2. Industry best practices
3. Creative ideas that match their event type
4. Budget-conscious recommendations when relevant

Format your response in clear, readable markdown with emojis for visual appeal.`;

      const response = await fetch(`${OPENROUTER_API_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Eventia - Event Planning Platform'
        },
        body: JSON.stringify({
          model: OPENROUTER_MODEL,
          messages: [
            {
              role: 'system',
              content: 'You are a helpful event planning expert. Provide practical, actionable advice for event organizers. Use markdown formatting with emojis to make your responses engaging and easy to read.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        content: data.choices[0].message.content,
        usage: data.usage
      };
    } catch (error) {
      console.error('Error calling OpenRouter API:', error);
      
      // Fallback responses if API fails
      const fallbackResponses = {
        'venue': `## 🎪 Venue Suggestions\n\nBased on your event type, here are some venue recommendations:\n\n**Large Events (500+ attendees):**\n• Convention Centers - Professional setup, great amenities\n• Outdoor Parks - Natural ambiance, spacious\n• Sports Arenas - High capacity, excellent facilities\n\n**Medium Events (100-500 attendees):**\n• Hotel Conference Rooms - All-inclusive packages\n• Art Galleries - Creative atmosphere\n• Rooftop Venues - Stunning city views\n\n**Small Events (<100 attendees):**\n• Co-working Spaces - Modern and flexible\n• Restaurants - Built-in catering\n• Community Centers - Affordable and versatile\n\n💡 **Tip:** Book 3-6 months in advance for popular venues!`,
        
        'pricing': `## 💰 Smart Pricing Strategy\n\nHere's a proven pricing structure:\n\n**Tiered Pricing:**\n• **Early Bird** (First 20%): 25-30% discount to drive initial sales\n• **Regular** (Next 60%): Standard market pricing\n• **Last Minute** (Final 20%): 10-15% premium for urgency\n\n**Ticket Types:**\n• **General Admission:** $75 - Base experience\n• **VIP:** $150 - Premium perks + early access\n• **Group (4+):** $60 each - Encourage group attendance\n\n📈 **Dynamic Pricing Tips:**\n• Increase prices when 70% sold out\n• Offer student/military discounts\n• Create bundle deals with merchandise`,
        
        'marketing': `## 📱 Marketing Plan\n\n**Digital Strategy:**\n• **Social Media:** Instagram & TikTok for visual content\n• **Email Campaigns:** 3-part sequence (announce → remind → last chance)\n• **Influencer Collabs:** Micro-influencers in your niche\n\n**Target Audience:**\n• **Students:** Campus partnerships + discounts\n• **Professionals:** LinkedIn ads + corporate packages\n• **Enthusiasts:** Niche forums + community outreach\n\n**Timeline:**\n• **8 weeks out:** Teaser campaign\n• **4 weeks out:** Main launch\n• **2 weeks out:** Push notifications\n• **48 hours out:** Final countdown`
      };

      const lowerMessage = userMessage.toLowerCase();
      let fallbackKey = 'default';
      
      if (lowerMessage.includes('venue') || lowerMessage.includes('location')) {
        fallbackKey = 'venue';
      } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('ticket')) {
        fallbackKey = 'pricing';
      } else if (lowerMessage.includes('market') || lowerMessage.includes('promote')) {
        fallbackKey = 'marketing';
      }

      return {
        success: false,
        content: fallbackResponses[fallbackKey] || `I'd love to help you plan your event! Could you tell me more about:\n\n• What type of event are you hosting?\n• Expected number of attendees?\n• Your target audience?\n• Budget range?\n\nWith these details, I can provide specific recommendations! 🎉`,
        isFallback: true
      };
    }
  },

  // Get venue recommendations
  getVenueRecommendations: async (eventDetails) => {
    const prompt = `Suggest specific venue recommendations for:
- Event Type: ${eventDetails.type}
- Attendees: ${eventDetails.attendees}
- Location: ${eventDetails.location}
- Budget: ${eventDetails.budget}
- Style: ${eventDetails.style}

Provide 3-5 specific venue suggestions with pros/cons for each.`;
    
    return await openRouterService.getEventSuggestions(prompt, eventDetails);
  },

  // Get pricing strategy
  getPricingStrategy: async (eventDetails) => {
    const prompt = `Create a detailed pricing strategy for:
- Event Type: ${eventDetails.type}
- Target Audience: ${eventDetails.audience}
- Competitor Pricing: ${eventDetails.competitorPricing}
- Value Proposition: ${eventDetails.valueProp}

Include tiered pricing, discount strategies, and dynamic pricing recommendations.`;
    
    return await openRouterService.getEventSuggestions(prompt, eventDetails);
  }
};