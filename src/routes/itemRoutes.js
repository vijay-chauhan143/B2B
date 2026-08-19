const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const { createItem, getItems, getItemById } = require('../controllers/itemController');
const { createItemValidator } = require('../validators/itemValidator');

router.post('/', protect, requireRole('admin'), createItemValidator, createItem);
router.get('/', getItems);
router.get('/:id', getItemById);

module.exports = router;
