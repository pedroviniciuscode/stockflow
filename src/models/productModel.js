
const db = require('../config/database');

// LISTAR TODOS OS PRODUTOS
const getAll = () => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                products.id,
                products.name,
                products.description,
                products.price,
                products.quantity,
                products.category_id,
                categories.name AS category_name,
                products.created_at
            FROM products
            LEFT JOIN categories
            ON products.category_id = categories.id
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

// BUSCAR PRODUTO POR ID
const getById = (id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                products.id,
                products.name,
                products.description,
                products.price,
                products.quantity,
                products.category_id,
                categories.name AS category_name,
                products.created_at
            FROM products
            LEFT JOIN categories
            ON products.category_id = categories.id
            WHERE products.id = ?
        `;

        db.query(sql, [id], (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results[0]);
            }
        });
    });
};

// CADASTRAR PRODUTO
const create = (product) => {
    return new Promise((resolve, reject) => {
        const { name, description, price, quantity, category_id } = product;

        const sql = `
            INSERT INTO products
            (name, description, price, quantity, category_id)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [name, description, price, quantity, category_id],
            (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results);
                }
            }
        );
    });
};

// ATUALIZAR PRODUTO
const update = (id, product) => {
    return new Promise((resolve, reject) => {
        const { name, description, price, quantity, category_id } = product;

        const sql = `
            UPDATE products
            SET name = ?, description = ?, price = ?, quantity = ?, category_id = ?
            WHERE id = ?
        `;

        db.query(
            sql,
            [name, description, price, quantity, category_id, id],
            (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results);
                }
            }
        );
    });
};

// EXCLUIR PRODUTO
const remove = (id) => {
    return new Promise((resolve, reject) => {

        const sql = 'DELETE FROM products WHERE id = ?';

        db.query(sql, [id], (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

// EXPORTAR FUNÇÕES
module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
