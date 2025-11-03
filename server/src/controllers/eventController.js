import Event from '../models/Event.js';
import User from '../models/User.js';

// @desc    Get all events with filtering and pagination
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      type,
      city,
      dateFrom,
      dateTo,
      priceMin,
      priceMax,
      search,
      sortBy = 'dateTime.start',
      sortOrder = 'asc'
    } = req.query;

    // Build filter object
    const filter = { status: 'published' };
    
    if (category) filter.category = category;
    if (type) filter.type = type;
    if (city) filter['location.address.city'] = new RegExp(city, 'i');
    
    // Date range filter
    if (dateFrom || dateTo) {
      filter['dateTime.start'] = {};
      if (dateFrom) filter['dateTime.start'].$gte = new Date(dateFrom);
      if (dateTo) filter['dateTime.start'].$lte = new Date(dateTo);
    }

    // Price filter
    if (priceMin !== undefined || priceMax !== undefined) {
      filter['pricing.type'] = 'paid';
      filter['pricing.tickets.price'] = {};
      if (priceMin !== undefined) filter['pricing.tickets.price'].$gte = parseFloat(priceMin);
      if (priceMax !== undefined) filter['pricing.tickets.price'].$lte = parseFloat(priceMax);
    }

    // Search filter
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') }
      ];
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const events = await Event.find(filter)
      .populate('organizer', 'displayName photoURL')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments(filter);

    res.json({
      success: true,
      data: events,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'displayName photoURL bio');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Increment views
    event.stats.views += 1;
    await event.save();

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private/Organizer
export const createEvent = async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      organizer: req.user._id,
      organizerInfo: {
        name: req.user.displayName,
        email: req.user.email,
        phone: req.user.phone
      }
    };

    const event = await Event.create(eventData);

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'stats.eventsHosted': 1 }
    });

    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating event: ' + error.message
    });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Organizer
export const updateEvent = async (req, res) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if user is the organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this event'
      });
    }

    event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('organizer', 'displayName photoURL');

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating event: ' + error.message
    });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Organizer
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if user is the organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this event'
      });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Get user's events
// @route   GET /api/events/my-events
// @access  Private
export const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Get featured events
// @route   GET /api/events/featured
// @access  Public
export const getFeaturedEvents = async (req, res) => {
  try {
    const events = await Event.find({ 
      status: 'published',
      'features.isFeatured': true,
      'dateTime.start': { $gte: new Date() }
    })
    .populate('organizer', 'displayName photoURL')
    .sort({ 'dateTime.start': 1 })
    .limit(6);

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};