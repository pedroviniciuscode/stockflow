
const StockMovement = require('../models/stockMovementModel');

// LISTAR MOVIMENTAÇÕES
const getMovements = async (req, res) => {
    try {
        const movements = await StockMovement.getAll();

        res.status(200).json(movements);

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar movimentações',
            error: error.message
        });
    }
};

// REGISTRAR MOVIMENTAÇÃO
const createMovement = async (req, res) => {
    try {
        const { product_id, type, quantity } = req.body;

        if (!product_id || !Number.isInteger(Number(product_id)) || Number(product_id) <= 0) {
            return res.status(400).json({
                message: 'Informe um ID de produto válido!'
            });
        }

        if (!['entrada', 'saida'].includes(type)) {
            return res.status(400).json({
                message: 'O tipo deve ser entrada ou saida!'
            });
        }

        if (
            quantity === undefined ||
            quantity === null ||
            quantity === '' ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) <= 0
        ) {
            return res.status(400).json({
                message: 'A quantidade deve ser um número inteiro maior que zero!'
            });
        }

        const movement = await StockMovement.create({
            product_id: Number(product_id),
            type,
            quantity: Number(quantity)
        });

        // RESPOSTA DE SUCESSO
        res.status(201).json({
            message: 'Movimentação registrada e estoque atualizado com sucesso!',
            id: movement.insertId,
            new_quantity: movement.newQuantity
        });

    } catch (error) {

        // TRATAMENTO DE ERROS
        const status = error.statusCode || 500;

        res.status(status).json({
            message: error.statusCode
                ? error.message
                : 'Erro ao registrar movimentação',

            ...(error.statusCode ? {} : {
                error: error.message
            })
        });
    }
};

module.exports = {
    getMovements,
    createMovement
};
