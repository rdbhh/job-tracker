import mongoose from 'mongoose'

export const STATUSES = ['to-apply', 'applied', 'interview', 'offer', 'rejected']

// The schema describes what one job looks like in the "jobs" collection.
// Mongoose checks these rules every time we save.
const jobSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Enter the company name'], trim: true, maxlength: 80 },
    role: { type: String, required: [true, 'Enter the job title'], trim: true, maxlength: 120 },
    city: { type: String, trim: true, maxlength: 80, default: '' },
    link: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
      // Only web links. Without this, someone could save "javascript:..." as a link.
      validate: {
        validator: (value) => value === '' || /^https?:\/\/\S+$/i.test(value),
        message: 'The link must start with http:// or https://',
      },
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Unknown stage' },
      default: 'to-apply',
    },
    appliedOn: { type: Date, default: null },
    notes: { type: String, trim: true, maxlength: 2000, default: '' },
  },
  { timestamps: true }, // adds createdAt and updatedAt
)

export default mongoose.model('Job', jobSchema)
