const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../services/productService");

// post /products
const createProductController = async (req, res) => {
  try {
    const product = await createProduct(req.user.id, req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// get /products
const getAllProductsController = async (req, res) => {
  try {
    const products = await getAllProducts(req.query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get /products/:id
const getProductController = async (req, res) => {
  try {
    const product = await getProductById(
      Number(req.params.id) // Because req.params are strings to change to number
    );
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// put /products/:id
const updateProductController = async (req, res) => {
  try {
    const product = await updateProduct(
      Number(req.params.id),
      req.user.id,
      req.body
    );
    res.json(product);
  } catch (error) {
    res.status(403).json({ message: error.message }); // Unauthorized or not found
  }
};

// delete /products/:id
const deleteProductController = async (req, res) => {
  try {
    await deleteProduct(Number(req.params.id), req.user.id);
    res.status(204).send();
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};

module.exports = {
  createProductController,
  getAllProductsController,
  getProductController,
  updateProductController,
  deleteProductController,
};
