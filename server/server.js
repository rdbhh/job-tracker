import 'dotenv/config'
import app from './app.js'
import { connectDB } from './config/db.js'

const PORT = process.env.PORT || 4000

try {
  await connectDB()
  // 127.0.0.1 means only this computer can reach the API. There is no login yet, so keep it that way.
  app.listen(PORT, '127.0.0.1', () => console.log(`API ready on http://127.0.0.1:${PORT}/api/jobs`))
} catch (error) {
  console.error('Could not connect to MongoDB:', error.message)
  console.error('Is it running? On Windows, open "Services" and start "MongoDB Server".')
  process.exit(1)
}
