const prisma = require("../config/prismaClient");

// Create a new product
const createProduct = async (sellerId, productData) => {
  return await prisma.product.create({
    data: {
      name: productData.name,
      description: productData.description,
      price: productData.price,
      inStock: productData.inStock,
      catagoryId: productData.catagoryId,
      sellerId: sellerId,
    },
  });
};

// Get all products
const getAllProducts = async (filters) => {
  return prisma.product.findMany({
    where: {
      categoryId: filters.categoryId,
    },
    include: {
      images: true,
      category: true,
      seller: {
        select: { id: true, fullName: true },
      },
    },
  });
};

// Get product by ID
const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id },
    include: {
      images: true,
      category: true,
    },
  });
};

// Update a product
const updateProduct = async (productId, sellerId, productData) => {
  const product = await getProductById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (product.sellerId !== sellerId) {
    throw new Error("Unauthorized");
  }

  return prisma.product.update({
    where: { id: productId },
    data: productData,
  });
};

// Delete a product
const deleteProduct = async (productId, sellerId) => {
  const product = await getProductById(productId);

  if (!product) {
    throw new Error("Product not found");
  }
  if (product.sellerId !== sellerId) {
    throw new Error("Unauthorized");
  }
  return prisma.product.delete({
    where: { id: productId },
  });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
