import Joi from 'joi';

// Simple validation schemas without complex conditional logic
export const validateEvent = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().max(100).required(),
    description: Joi.string().max(2000).required(),
    shortDescription: Joi.string().max(200).optional(),
    category: Joi.string().valid(
      'music', 'conference', 'workshop', 'sports', 'arts', 
      'food', 'tech', 'business', 'networking', 'other'
    ).required(),
    type: Joi.string().valid('online', 'in-person', 'hybrid').default('in-person'),
    dateTime: Joi.object({
      start: Joi.date().required(),
      end: Joi.date().required()
    }).required(),
    location: Joi.object({
      venue: Joi.string().optional(),
      address: Joi.object({
        street: Joi.string().optional(),
        city: Joi.string().optional(),
        state: Joi.string().optional(),
        country: Joi.string().optional(),
        zipCode: Joi.string().optional()
      }).optional(),
      coordinates: Joi.object({
        lat: Joi.number().optional(),
        lng: Joi.number().optional()
      }).optional(),
      onlineUrl: Joi.string().uri().optional()
    }).optional(),
    pricing: Joi.object({
      type: Joi.string().valid('free', 'paid', 'donation').required(),
      tickets: Joi.array().items(Joi.object({
        name: Joi.string().required(),
        price: Joi.number().min(0).required(),
        quantity: Joi.number().integer().min(1).required(),
        description: Joi.string().optional(),
        benefits: Joi.array().items(Joi.string()).optional()
      })).optional()
    }).required(),
    capacity: Joi.object({
      total: Joi.number().integer().min(1).required()
    }).required(),
    tags: Joi.array().items(Joi.string()).optional(),
    features: Joi.object({
      isFeatured: Joi.boolean().optional(),
      hasFood: Joi.boolean().optional(),
      hasDrinks: Joi.boolean().optional(),
      isAccessible: Joi.boolean().optional(),
      parkingAvailable: Joi.boolean().optional(),
      ageRestricted: Joi.boolean().optional(),
      minAge: Joi.number().integer().min(1).max(100).optional()
    }).optional(),
    schedule: Joi.array().items(Joi.object({
      time: Joi.date().required(),
      title: Joi.string().required(),
      description: Joi.string().optional(),
      speaker: Joi.string().optional()
    })).optional()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  next();
};

export const validateOrder = (req, res, next) => {
  const schema = Joi.object({
    eventId: Joi.string().required(),
    tickets: Joi.array().items(Joi.object({
      ticketType: Joi.string().required(),
      quantity: Joi.number().integer().min(1).required()
    })).min(1).required(),
    customerInfo: Joi.object({
      email: Joi.string().email().required(),
      name: Joi.string().required(),
      phone: Joi.string().optional()
    }).required()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  next();
};