const Product = require('../models/Product');

const getProducts = async (req, res) => {
  const { q, page = 1, limit = 12, category } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  const skip = (Number(page) - 1) * Number(limit);
  const total = await Product.countDocuments(filter);
  const products = await Product.find(filter).populate('seller', 'name email').skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  res.json({ items: products, meta: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) } });
};

const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('seller', 'name email');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

const User = require('../models/User');

const addReview = async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  // find user name from db to ensure accuracy
  const user = await User.findById(req.user.userId).select('name');
  const review = { user: req.user.userId, name: user ? user.name : 'Customer', rating: Number(rating), comment };
  product.reviews.unshift(review);
  await product.save();
  const populated = await Product.findById(req.params.id).populate('reviews.user', 'name');
  res.status(201).json(populated.reviews);
}

const createProduct = async (req, res) => {
  const { title, description, price, image, category } = req.body;
  const product = await Product.create({ title, description, price, image, category, seller: req.user.userId });
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  if (product.seller.toString() !== req.user.userId) return res.status(403).json({ message: 'Not authorized' });
  const { title, description, price, image, category } = req.body;
  product.title = title ?? product.title;
  product.description = description ?? product.description;
  product.price = price ?? product.price;
  product.image = image ?? product.image;
  product.category = category ?? product.category;
  await product.save();
  res.json(product);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  if (product.seller.toString() !== req.user.userId) return res.status(403).json({ message: 'Not authorized' });
  await product.remove();
  res.json({ message: 'Deleted' });
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview };
