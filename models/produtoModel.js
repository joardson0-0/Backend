const db = require('../config/database');

const ProdutoModel = {

    // READ - listar todos os produtos
    async listarTodos() {
        const [linhas] = await db.query(
            `SELECT id, nome, descricao, preco, criado_em
             FROM produtos
             ORDER BY id DESC`
        );

        return linhas;
    },

    // READ - buscar produto por ID
    async buscarPorID(id) {
        const [linhas] = await db.query(
            `SELECT id, nome, descricao, preco, criado_em
             FROM produtos
             WHERE id = ?`,
            [id]
        );

        return linhas[0] || null;
    },

    // CREATE - cadastrar produto
    async criar(produto) {
        const { nome, descricao, preco } = produto;

        const [resultado] = await db.query(
            `INSERT INTO produtos
             (nome, descricao, preco)
             VALUES (?, ?, ?)`,
            [nome, descricao || null, preco]
        );

        return resultado.insertId;
    },

    // UPDATE - atualizar produto
    async atualizar(id, produto) {
        const { nome, descricao, preco } = produto;

        const [resultado] = await db.query(
            `UPDATE produtos
             SET nome = ?, descricao = ?, preco = ?
             WHERE id = ?`,
            [nome, descricao || null, preco, id]
        );

        return resultado.affectedRows;
    },

    // DELETE - excluir produto
    async excluir(id) {
        const [resultado] = await db.query(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );

        return resultado.affectedRows;
    }

};

module.exports = ProdutoModel;