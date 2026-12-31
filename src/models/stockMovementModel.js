const db = require('../config/database');

// LISTAR MOVIMENTAÇÕES
const getAll = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                stock_movements.id,
                stock_movements.product_id,
                products.name AS product_name,
                stock_movements.type,
                stock_movements.quantity,
                stock_movements.created_at

            FROM stock_movements

            INNER JOIN products
            ON stock_movements.product_id = products.id

            ORDER BY stock_movements.created_at DESC
        `;

        db.query(sql, (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

// REGISTRAR MOVIMENTAÇÃO E ATUALIZAR ESTOQUE
const create = (movement) => {
    return new Promise((resolve, reject) => {

        const { product_id, type, quantity } = movement;

        // Inicia uma transação
        db.beginTransaction((transactionError) => {

            if (transactionError) {
                return reject(transactionError);
            }

            // Busca o produto e bloqueia sua linha durante a operação
            const sqlSelect = `
                SELECT quantity
                FROM products
                WHERE id = ?
                FOR UPDATE
            `;

            db.query(sqlSelect, [product_id], (selectError, products) => {

                if (selectError) {
                    return db.rollback(() => reject(selectError));
                }

                if (products.length === 0) {
                    const error = new Error('Produto não encontrado!');
                    error.statusCode = 404;

                    return db.rollback(() => reject(error));
                }

                const currentQuantity = products[0].quantity;

                // Impede saída maior que o estoque disponível
                if (type === 'saida' && quantity > currentQuantity) {
                    const error = new Error('Estoque insuficiente para essa saída!');
                    error.statusCode = 400;

                    return db.rollback(() => reject(error));
                }

                // Calcula o novo estoque
                const newQuantity = type === 'entrada'
                    ? currentQuantity + quantity
                    : currentQuantity - quantity;

                // Registra a movimentação
                const sqlInsert = `
                    INSERT INTO stock_movements
                    (product_id, type, quantity)
                    VALUES (?, ?, ?)
                `;

                db.query(
                    sqlInsert,
                    [product_id, type, quantity],
                    (insertError, result) => {

                        if (insertError) {
                            return db.rollback(() => reject(insertError));
                        }

                        // Atualiza a quantidade do produto
                        const sqlUpdate = `
                            UPDATE products
                            SET quantity = ?
                            WHERE id = ?
                        `;

                        db.query(
                            sqlUpdate,
                            [newQuantity, product_id],
                            (updateError) => {

                                if (updateError) {
                                    return db.rollback(() => reject(updateError));
                                }

                                // Confirma as duas operações
                                db.commit((commitError) => {

                                    if (commitError) {
                                        return db.rollback(() => reject(commitError));
                                    }

                                    resolve({
                                        insertId: result.insertId,
                                        newQuantity
                                    });
                                });
                            }
                        );
                    }
                );
            });
        });
    });
};

module.exports = {
    getAll,
    create
};