const Cart = require('../models/Cart');

const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user.userId });
  if (!cart) return res.json({ items: [] });
  // capture product ids before population (in case some products are deleted)
  const productIds = cart.items.map(i => i.product ? i.product.toString() : null);
  await cart.populate('items.product');
  const result = cart.toObject();
  result.items = result.items.map((it, idx) => ({ ...it, productId: productIds[idx] }));
  res.json(result);
};

const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  let cart = await Cart.findOne({ user: req.user.userId });
  if (!cart) cart = await Cart.create({ user: req.user.userId, items: [] });
  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx > -1) {
    cart.items[idx].quantity += quantity || 1;
  } else {
    cart.items.push({ product: productId, quantity: quantity || 1 });
  }
  await cart.save();
  const productIds = cart.items.map(i => i.product ? i.product.toString() : null);
  await cart.populate('items.product');
  const result = cart.toObject();
  result.items = result.items.map((it, idx) => ({ ...it, productId: productIds[idx] }));
  res.json(result);
};

const updateItem = async (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  const cart = await Cart.findOne({ user: req.user.userId });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: 'Item not in cart' });
  if (quantity <= 0) cart.items.splice(idx, 1);
  else cart.items[idx].quantity = quantity;
  await cart.save();
  const productIds = cart.items.map(i => i.product ? i.product.toString() : null);
  await cart.populate('items.product');
  const result = cart.toObject();
  result.items = result.items.map((it, idx) => ({ ...it, productId: productIds[idx] }));
  res.json(result);
};

const removeItem = async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user.userId });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: 'Item not in cart' });
  cart.items.splice(idx, 1);
  await cart.save();
  await cart.populate('items.product');
  res.json(cart);
};

const removeItemById = async (req, res) => {
  const { id } = req.params; // cart item _id
  const cart = await Cart.findOne({ user: req.user.userId });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  const item = cart.items.id(id);
  if (!item) return res.status(404).json({ message: 'Item not in cart' });
  item.remove();
  await cart.save();
  await cart.populate('items.product');
  res.json(cart);
};

module.exports = { getCart, addToCart, updateItem, removeItem, removeItemById };
