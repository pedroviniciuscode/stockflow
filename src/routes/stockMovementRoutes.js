const express = require('express');

const router = express.Router();

const stockMovementController = require('../controllers/stockMovementController');

// LISTAR MOVIMENTAÇÕES
router.get('/', stockMovementController.getMovements);

// REGISTRAR MOVIMENTAÇÃO
router.post('/', stockMovementController.createMovement);

module.exports = router;