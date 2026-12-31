
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

const getProducts = async (req, res) => {
    try {
        const products = await Product.getAll();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar produtos',
            error: error.message
        });
    }
};

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de produto válido!'
            });
        }

        const product = await Product.getById(id);

        if (!product) {
            return res.status(404).json({
                message: 'Produto não encontrado!'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar produto',
            error: error.message
        });
    }
};

const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            quantity,
            category_id
        } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'O nome do produto é obrigatório!'
            });
        }

        if (
            price === undefined ||
            price === null ||
            price === '' ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: 'O preço deve ser um número maior que zero!'
            });
        }

        if (
            quantity === undefined ||
            quantity === null ||
            quantity === '' ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) < 0
        ) {
            return res.status(400).json({
                message: 'A quantidade deve ser um número inteiro igual ou maior que zero!'
            });
        }

        if (category_id !== undefined && category_id !== null) {
            if (!Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
                return res.status(400).json({
                    message: 'Informe uma categoria válida!'
                });
            }

            const category = await Category.getById(category_id);

            if (!category) {
                return res.status(400).json({
                    message: 'A categoria informada não existe!'
                });
            }
        }

        const product = await Product.create({
            name: name.trim(),
            description,
            price: Number(price),
            quantity: Number(quantity),
            category_id: category_id ?? null
        });

        res.status(201).json({
            message: 'Produto cadastrado com sucesso!',
            id: product.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao cadastrar produto',
            error: error.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de produto válido!'
            });
        }

        const {
            name,
            description,
            price,
            quantity,
            category_id
        } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'O nome do produto é obrigatório!'
            });
        }

        if (
            price === undefined ||
            price === null ||
            price === '' ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: 'O preço deve ser um número maior que zero!'
            });
        }

        if (
            quantity === undefined ||
            quantity === null ||
            quantity === '' ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) < 0
        ) {
            return res.status(400).json({
                message: 'A quantidade deve ser um número inteiro igual ou maior que zero!'
            });
        }

        if (category_id !== undefined && category_id !== null) {
            if (!Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
                return res.status(400).json({
                    message: 'Informe uma categoria válida!'
                });
            }

            const category = await Category.getById(category_id);

            if (!category) {
                return res.status(400).json({
                    message: 'A categoria informada não existe!'
                });
            }
        }

        const product = await Product.update(id, {
            name: name.trim(),
            description,
            price: Number(price),
            quantity: Number(quantity),
            category_id: category_id ?? null
        });

        if (product.affectedRows === 0) {
            return res.status(404).json({
                message: 'Produto não encontrado!'
            });
        }

        res.status(200).json({
            message: 'Produto atualizado com sucesso!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao atualizar produto',
            error: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.remove(id);

        if (product.affectedRows === 0) {
            return res.status(404).json({
                message: 'Produto não encontrado!'
            });
        }

        res.status(200).json({
            message: 'Produto excluído com sucesso!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao excluir produto',
            error: error.message
        });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
