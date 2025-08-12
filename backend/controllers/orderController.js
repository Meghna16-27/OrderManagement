const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const ordersFile = path.join(__dirname, 'orders.json');

const readOrders = () => {
  if (!fs.existsSync(ordersFile)) return [];
  const data = fs.readFileSync(ordersFile);
  return JSON.parse(data);
};

const writeOrders = (orders) => {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
};

// GET /orders
exports.getOrders = (req, res) => {
  const orders = readOrders();
  res.json(orders);
};

// GET /orders/:id
exports.getOrderById = (req, res) => {
  const orders = readOrders();
  const order = orders.find((o) => o.orderId === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};

// POST /orders
exports.createOrder = (req, res) => {
  const { customerName, orderAmount } = req.body;
  const file = req.file;

  if (!customerName || !orderAmount || !file) {
    return res.status(400).json({ message: 'Missing fields or file' });
  }

  const order = {
    orderId: uuidv4(),
    customerName,
    orderAmount: parseFloat(orderAmount),
    orderDate: new Date().toISOString(),
    invoiceFileUrl: `http://localhost:4000/invoices/${file.originalname}` // <-- Changed to original name
  };

  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);

  // Save the PDF file physically (optional)
  const invoicesDir = path.join(__dirname, '..', 'invoices');
  if (!fs.existsSync(invoicesDir)) {
    fs.mkdirSync(invoicesDir);
  }
  fs.writeFileSync(path.join(invoicesDir, file.originalname), file.buffer);

  res.status(201).json({ message: 'Order created', order });
};
