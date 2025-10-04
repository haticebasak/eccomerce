const Product = require('../models/Product'); 

// Tüm ürünleri getir
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({products});
  } catch (error) {
    res.status(500).json({ message: "Ürünler getirilemedi", error });
  }
};

// Tek bir ürünü getir
const getProductById = async (req, res) => {
  try {
    const {productId} = req.body
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.status(200).json({product});
  } catch (error) {
    res.status(500).json({ message: "Ürün getirilemedi", error });
  }
};

// Yeni bir ürün ekle
const createProduct = async (req, res) => {
  const { name, description, price, image, category, subCategory, sizes, bestseller } = req.body;

  try {
    const newProduct = new Product({
      name,
      description,
      price,
      image,
      category,
      subCategory,
      sizes,
      bestseller
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: "Ürün oluşturulamadı", error });
  }
};

// Bir ürünü güncelle
const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Ürün güncellenemedi", error });
  }
};

// Bir ürünü sil
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.status(200).json({ message: "Ürün başarıyla silindi" });
  } catch (error) {
    res.status(500).json({ message: "Ürün silinemedi", error });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
