const mongoose = require('mongoose');
const Interest = require('../models/Interest');
const Item = require('../models/Item');

exports.submitInterest = async (req, res, next) => {
  try {
    const { itemId } = req.body;
    const userId = req.user.userId;

    if (!mongoose.Types.ObjectId.isValid(itemId)) return res.status(400).json({ success: false, message: 'Invalid itemId' });

    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    if (item.status !== 'Available') return res.status(400).json({ success: false, message: 'Item not available' });

    // Check duplicate
    const existing = await Interest.findOne({ itemId, userId });
    if (existing) return res.status(409).json({ success: false, message: 'Interest already submitted' });

    const interest = await Interest.create({ itemId, userId });
    res.status(201).json({ success: true, message: 'Interest submitted successfully', data: interest });
  } catch (err) {
    next(err);
  }
};

exports.getMyInterests = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const interests = await Interest.find({ userId }).populate('itemId', 'title category areaCode price status');
    res.json({ success: true, data: interests });
  } catch (err) {
    next(err);
  }
};

exports.adminGetInterests = async (req, res, next) => {
  try {
    const { status, itemId } = req.query;
    let { page = 1, limit = 20 } = req.query;
    page = parseInt(page, 10) || 1;
    limit = Math.min(parseInt(limit, 10) || 20, 50);

    const filter = {};
    if (status) filter.status = status;
    if (itemId && mongoose.Types.ObjectId.isValid(itemId)) filter.itemId = itemId;

    const total = await Interest.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    const data = await Interest.find(filter)
      .populate('itemId', 'title')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({ success: true, data, pagination: { page, limit, total, totalPages } });
  } catch (err) {
    next(err);
  }
};

exports.updateInterestStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['Pending', 'Approved', 'Rejected'].includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'Invalid id' });

    const interest = await Interest.findById(id);
    if (!interest) return res.status(404).json({ success: false, message: 'Interest not found' });

    interest.status = status;
    await interest.save();

    res.json({ success: true, message: 'Interest status updated', data: interest });
  } catch (err) {
    next(err);
  }
};
