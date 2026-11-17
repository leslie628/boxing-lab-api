import { Router } from 'express'
import { getAllSkills, updateSkillStatus, createSkillController } from '../controllers/skillController.js'

const router = Router()

router.get('/', getAllSkills)
router.patch('/:id/status', updateSkillStatus)
router.post('/',createSkillController)

export default router
