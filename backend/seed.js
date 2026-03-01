require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const User = require('./models/User')
const Product = require('./models/Product')

const uri = process.env.MONGO_URI
if (!uri) {
  console.error('MONGO_URI not set in environment')
  process.exit(1)
}

const categories = ['Electronics','Fashion','Books','Home','Sports']

const randomPrice = () => Math.floor(Math.random() * (49999 - 499 + 1)) + 499

const sampleDescriptions = [
  'High quality product with reliable performance and great value.',
  'A must-have item with excellent reviews and trusted brand quality.',
  'Carefully designed, built to last, and backed by a satisfied customer base.',
  'Comfortable, stylish, and practical — perfect for everyday use.',
  'Premium materials and craftsmanship for long-term satisfaction.'
]

async function seed(){
  try{
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    console.log('Connected to MongoDB')

    // Development-only: clear collections
    await Product.deleteMany({})
    await User.deleteMany({})
    console.log('Cleared Users and Products')

    // Create demo users
    const salt = await bcrypt.genSalt(10)
    const sellerPw = await bcrypt.hash('123456', salt)
    const customerPw = await bcrypt.hash('123456', salt)

    const seller = await User.create({ name: 'Demo Seller', email: 'seller@example.com', password: sellerPw, role: 'seller' })
    const customer = await User.create({ name: 'Demo Customer', email: 'customer@example.com', password: customerPw, role: 'customer' })

    console.log('Created demo users')

    // Create 30 products
    const products = []
    for (let i = 0; i < 30; i++){
      const category = categories[i % categories.length]
      const title = `${category} Product ${i+1}`
      const description = sampleDescriptions[i % sampleDescriptions.length]
      const price = randomPrice()
      // Use loremflickr to get category-relevant images (sports, fashion, electronics, books, home)
      const safeCategory = category.replace(/\s+/g,'').toLowerCase()
      const tagMap = {
        electronics: 'electronics,gadgets',
        fashion: 'fashion,clothes,apparel',
        books: 'books,reading',
        home: 'furniture,interior,home',
        sports: 'sports,fitness'
      }
      const tag = tagMap[safeCategory] || safeCategory
      // `lock` ensures deterministic image per product so images remain stable
      const image = `https://loremflickr.com/800/600/${encodeURIComponent(tag)}?lock=${safeCategory}-${i}`
      // Add a default 5-star review from demo customer so products show rating by default
      const reviews = [{ user: customer._id, name: customer.name, rating: 5, comment: 'Excellent product', createdAt: new Date() }]
      products.push({ title, description, price, image, category, seller: seller._id, reviews })
    }

    await Product.insertMany(products)
    console.log('Inserted 30 products')

    console.log('Database seeded successfully')
    process.exit(0)
  }catch(err){
    console.error('Seeding error', err)
    process.exit(1)
  }
}

seed()
