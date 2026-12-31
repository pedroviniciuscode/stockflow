
const db = require('../config/database');

const getAll = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM categories', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            'SELECT * FROM categories WHERE id = ?',
            [id],
            (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results[0]);
                }
            }
        );
    });
};

const create = (category) => {
    return new Promise((resolve, reject) => {
        const { name, description } = category;

        const sql = `
            INSERT INTO categories (name, description)
            VALUES (?, ?)
        `;

        db.query(sql, [name, description], (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const update = (id, category) => {
    return new Promise((resolve, reject) => {
        const { name, description } = category;

        const sql = `
            UPDATE categories
            SET name = ?, description = ?
            WHERE id = ?
        `;

        db.query(sql, [name, description, id], (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const remove = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            'DELETE FROM categories WHERE id = ?',
            [id],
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

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
