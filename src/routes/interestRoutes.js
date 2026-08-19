const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  submitInterest,
  getMyInterests,
  adminGetInterests,
  updateInterestStatus,
} = require('../controllers/interestController');
const { createInterestValidator } = require('../validators/interestValidator');

router.post('/', protect, createInterestValidator, submitInterest);
router.get('/my', protect, getMyInterests);
router.get('/', protect, requireRole('admin'), adminGetInterests);
router.patch('/:id/status', protect, requireRole('admin'), updateInterestStatus);

module.exports = router;
