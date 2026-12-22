import express from 'express'
import jobRoutes from './routes/jobRoutes.js'

const app = express()

app.use(express.json()) // turns the JSON body of a request into req.body
app.use('/api/jobs', jobRoutes)

app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }))

// Every error thrown in a controller ends up here (Express 5 does this for async functions too).
app.use((error, req, res, next) => {
  if (error.name === 'ValidationError') {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([field, e]) => [
        field,
        e.name === 'CastError' ? 'This value is not valid' : e.message,
      ]),
    )
    return res.status(422).json({ message: 'Check the highlighted fields', errors })
  }
  if (error.name === 'CastError') return res.status(400).json({ message: 'This id is not valid' })
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' })

  console.error(error)
  res.status(500).json({ message: 'Something broke on the server. Check its terminal.' })
})

export default app
