import Event from '../models/Event.js';

// Mock AI service - replace with actual OpenAI API calls
class AIService {
  async getEventEmbedding(event) {
    // Simulate generating embeddings from event data
    const text = `${event.title} ${event.description} ${event.category} ${event.tags?.join(' ')}`;
    return this.textToEmbedding(text);
  }

  async textToEmbedding(text) {
    // Mock embedding generation
    // In production, use: await openai.embeddings.create({ input: text, model: "text-embedding-ada-002" });
    const embedding = new Array(1536).fill(0).map(() => Math.random() * 2 - 1);
    return embedding;
  }

  cosineSimilarity(vecA, vecB) {
    const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const normA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const normB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    return dotProduct / (normA * normB);
  }

  async findSimilarEvents(targetEvent, allEvents, limit = 5) {
    const targetEmbedding = await this.getEventEmbedding(targetEvent);
    
    const eventsWithSimilarity = await Promise.all(
      allEvents.map(async (event) => {
        if (event._id.toString() === targetEvent._id.toString()) return null;
        
        const eventEmbedding = await this.getEventEmbedding(event);
        const similarity = this.cosineSimilarity(targetEmbedding, eventEmbedding);
        
        return { ...event.toObject(), similarity };
      })
    );

    return eventsWithSimilarity
      .filter(event => event !== null)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, limit);
  }
}

const aiService = new AIService();

export const getRecommendations = async (req, res) => {
  try {
    const { eventId, limit = 5 } = req.query;

    const targetEvent = await Event.findById(eventId);
    if (!targetEvent) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Get other published events
    const allEvents = await Event.find({ 
      _id: { $ne: eventId }, 
      status: 'published',
      'dateTime.start': { $gte: new Date() }
    }).limit(50); // Limit for performance

    const recommendations = await aiService.findSimilarEvents(targetEvent, allEvents, parseInt(limit));

    res.json({ 
      success: true, 
      data: recommendations 
    });
  } catch (error) {
    console.error('AI Recommendation Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to generate recommendations' 
    });
  }
};