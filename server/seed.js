// Adds a few invented jobs so the board is not empty. It never touches existing data.
import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import Job from './models/Job.js'

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

const samples = [
  { company: 'Sample: Studio Zellij', role: 'Junior React developer', city: 'Rabat', status: 'to-apply', notes: 'Read their latest projects before writing.' },
  { company: 'Sample: Cafe Logiciel', role: 'Laravel developer', city: 'Remote', status: 'to-apply' },
  { company: 'Sample: Nouakil Web', role: 'Fullstack developer', city: 'Casablanca', status: 'applied', appliedOn: daysAgo(10) },
  { company: 'Sample: Marsa Apps', role: 'Junior PHP developer', city: 'Salé', status: 'applied', appliedOn: daysAgo(2) },
  { company: 'Sample: Oued Data', role: 'Frontend developer', city: 'Rabat', status: 'interview', appliedOn: daysAgo(14), notes: 'Call with the team lead. Prepare the CarFinder demo.' },
  { company: 'Sample: Tariq Systems', role: 'Web developer', city: 'Kenitra', status: 'rejected', appliedOn: daysAgo(25) },
]

await connectDB()
const count = await Job.countDocuments()
if (count > 0) {
  console.log(`Nothing added: the board already has ${count} job(s).`)
} else {
  await Job.create(samples)
  console.log(`Added ${samples.length} sample jobs.`)
}
await mongoose.disconnect()
