import mongoose from 'mongoose'

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/dossier'

// Opens the connection to MongoDB. The database "dossier" is created
// by MongoDB itself the first time we save something in it.
export async function connectDB(uri = process.env.MONGO_URI || DEFAULT_URI) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
}
