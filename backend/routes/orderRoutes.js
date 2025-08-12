const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  createOrder,
  getOrderById,
  getOrders  // ✅ fixed: was `getAllOrders`
} = require('../controllers/orderController');

// Configure multer for PDF file upload
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const filetypes = /pdf/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only PDF files are allowed!'));
  }
});

// POST /orders – Create new order
router.post('/', upload.single('invoice'), createOrder);

// GET /orders/:id – Fetch order by ID
router.get('/:id', getOrderById);

// GET /orders – List all orders
router.get('/', getOrders);  // ✅ fixed

module.exports = router;
