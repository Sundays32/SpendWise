
import { Router } from 'express';

import {
  createCategoryController,
  getCategoriesController,
  getCategoryController,
  updateCategoryController,
  deleteCategoryController,
} from './category.controller.js';

import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

// All category routes require authentication.
router.use(authenticate);

// Create a category
router.post('/', createCategoryController);

// Get all categories belonging to the logged-in user
router.get('/', getCategoriesController);

// Get a single category
router.get('/:id', getCategoryController);

// Update a category
router.patch('/:id', updateCategoryController);

// Delete a category
router.delete('/:id', deleteCategoryController);

export default router;
