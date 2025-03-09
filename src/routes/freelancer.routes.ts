import { Router } from 'express';
import { 
  getFreelancers,
  getFreelancerById,
  createFreelancer,
  updateFreelancer
} from '../controllers/freelancer.controller';

const router = Router();

router.get('/', getFreelancers);
router.get('/:id', getFreelancerById);
router.post('/', createFreelancer);
router.put('/:id', updateFreelancer);

export const freelancerRoutes = router; 