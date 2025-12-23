const express = require('express');
const router = express.Router();

const auth = require('../middlewares/authMiddleware');
const allowRoles = require('../middlewares/roleMiddleware');
const {
  createProductController,
  getAllProductsController,
  getProductController,
  updateProductController,
  deleteProductController,
} = require('../controllers/productController');


router.get('/', getAllProductsController);
router.get('/:id', getProductController);
router.post('/', auth, allowRoles('seller'), createProductController);
router.put('/:id', auth, allowRoles('seller'), updateProductController);
router.delete('/:id', auth, allowRoles('seller'), deleteProductController);

module.exports = router;
