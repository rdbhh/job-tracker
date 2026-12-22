import { Router } from 'express'
import { createJob, deleteJob, listJobs, updateJob } from '../controllers/jobController.js'

const router = Router()

router.get('/', listJobs)
router.post('/', createJob)
router.patch('/:id', updateJob)
router.delete('/:id', deleteJob)

export default router
