
const Category = require('../models/categoryModel');

const getCategories = async (req, res) => {
    try {
        const categories = await Category.getAll();

        res.status(200).json(categories);

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar categorias',
            error: error.message
        });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de categoria válido!'
            });
        }

        const category = await Category.getById(id);

        if (!category) {
            return res.status(404).json({
                message: 'Categoria não encontrada!'
            });
        }

        res.status(200).json(category);

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar categoria',
            error: error.message
        });
    }
};

const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'O nome da categoria é obrigatório!'
            });
        }

        const category = await Category.create({
            name: name.trim(),
            description
        });

        res.status(201).json({
            message: 'Categoria cadastrada com sucesso!',
            id: category.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao cadastrar categoria',
            error: error.message
        });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de categoria válido!'
            });
        }

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'O nome da categoria é obrigatório!'
            });
        }

        const category = await Category.update(id, {
            name: name.trim(),
            description
        });

        if (category.affectedRows === 0) {
            return res.status(404).json({
                message: 'Categoria não encontrada!'
            });
        }

        res.status(200).json({
            message: 'Categoria atualizada com sucesso!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao atualizar categoria',
            error: error.message
        });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de categoria válido!'
            });
        }

        const category = await Category.remove(id);

        if (category.affectedRows === 0) {
            return res.status(404).json({
                message: 'Categoria não encontrada!'
            });
        }

        res.status(200).json({
            message: 'Categoria excluída com sucesso!'
        });

    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                message: 'Não é possível excluir uma categoria que possui produtos associados!'
            });
        }

        res.status(500).json({
            message: 'Erro ao excluir categoria',
            error: error.message
        });
    }
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
