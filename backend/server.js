import express from 'express'
import mongodb, { MongoClient } from 'mongodb'
import 'dotenv/config'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()
const port = 3000

app.use(cors())
app.use(bodyParser.json())

// Database Name
const dbName = 'PassOP';

// Connection URL
const url = 'mongodb://localhost:27017/'
const client = new MongoClient(url)

client.connect();

// Get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  console.log('Found passwords =>', findResult);
  res.json(findResult)
})

// Save a password
app.post('/', async (req, res) => {
  let password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  console.log('Found passwords =>', findResult);
  res.json({ success: true ,results: findResult})
})

// Delete a password
app.delete('/', async (req, res) => {
  let password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password);
  console.log('Found passwords =>', findResult);
  res.json({ success: true ,results: findResult})
})

app.listen(port, () => {
  console.log(`Example app listening on  http://localhost:${port}`)
})