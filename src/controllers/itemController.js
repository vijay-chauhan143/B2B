const mongoose = require('mongoose');
const Item = require('../models/Item');

exports.createItem = async (req, res, next) => {
  try {
    const { title, category, areaCode, price, status, description } = req.body;
    const sellerId = req.user.userId;

    const item = await Item.create({ title, category, areaCode, price, status, description, sellerId });
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

exports.getItems = async (req, res, next) => {
  try {
    const { category, areaCode, minPrice, maxPrice, status } = req.query;
    let { page = 1, limit = 20 } = req.query;
    page = parseInt(page, 10) || 1;
    limit = Math.min(parseInt(limit, 10) || 20, 50);

    const filter = {};
    if (category) filter.category = category;
    if (areaCode) filter.areaCode = areaCode;
    if (status) filter.status = status;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const total = await Item.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    const items = await Item.find(filter)
      .select('title category areaCode price status description createdAt')
    //   .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      data: items,
      pagination: { page, limit, total, totalPages,hasMore: page < totalPages },
    });
  } catch (err) {
    next(err);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'Invalid item id' });
    const item = await Item.findById(id).populate('sellerId', 'name role');
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    // Do not expose sensitive seller contact info. Only expose safe fields.
    const result = {
      _id: item._id,
      title: item.title,
      category: item.category,
      areaCode: item.areaCode,
      price: item.price,
      status: item.status,
      description: item.description,
      seller: item.sellerId ? { _id: item.sellerId._id, name: item.sellerId.name } : null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    };

    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};
