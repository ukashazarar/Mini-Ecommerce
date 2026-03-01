require('dotenv').config()
const maybeConnect = require('./config/db')
const mongoose = require('mongoose')

async function directConnect(){
  const uri = process.env.MONGO_URI
  if (!uri) throw new Error('MONGO_URI not set')
  return mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
}

(async ()=>{
  try{
    if (typeof maybeConnect === 'function') await maybeConnect()
    else await directConnect()
    console.log('Connection test OK')
    process.exit(0)
  }catch(err){
    console.error('Connection test FAILED', err)
    process.exit(1)
  }
})()
