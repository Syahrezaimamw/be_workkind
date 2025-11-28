import exprees from 'express';
const router = exprees.Router();
import { getIndex } from '../controllers/indexController.js';

router.get('/', getIndex);      