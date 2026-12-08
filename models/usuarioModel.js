
const db = require('../config/database');

const {
    gerarHash,
    verificarSenha
} = require('../utils/cripto');

const UsuarioModel = {

    // CADASTRAR USUARIO
    async cadastrar({ nome, email, senha }) {

        const senhaHash = gerarHash(senha);

        const [resultado] = await db.query(

            `INSERT INTO usuarios
            (nome, email, senha, isadmin)
            VALUES (?, ?, ?, 0)`,

            [nome, email, senhaHash]

        );

        return {
            id: resultado.insertId,
            nome,
            email,
            isadmin: false
        };

    },

    // REALIZAR LOGIN
    async login({ login, senha }) {

        const identificador = String(login).trim();

        const [linhas] = await db.query(

            `SELECT id, nome, email, senha, isadmin
             FROM usuarios
             WHERE email = ? OR nome = ?
             LIMIT 1`,

            [identificador, identificador]

        );

        if (linhas.length === 0) {
            return null;
        }

        const usuarioBanco = linhas[0];

        const senhaCorreta = verificarSenha(
            senha,
            usuarioBanco.senha
        );

        if (!senhaCorreta) {
            return null;
        }

        // NAO RETORNAR O HASH DA SENHA
        return {

            id: usuarioBanco.id,

            nome: usuarioBanco.nome,

            email: usuarioBanco.email,

            isadmin: Number(usuarioBanco.isadmin) === 1

        };

    }

};

module.exports = UsuarioModel;
