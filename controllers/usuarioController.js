
const usuarioModel = require('../models/usuarioModel');

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// CADASTRAR USUARIO
const cadastrar = async (req, res) => {

    try {

        const nome = typeof req.body.nome === 'string'
            ? req.body.nome.trim()
            : '';

        const email = typeof req.body.email === 'string'
            ? req.body.email.trim().toLowerCase()
            : '';

        const senha = req.body.senha;

        if (
            !nome ||
            nome.length > 150 ||
            !emailValido(email) ||
            typeof senha !== 'string' ||
            senha.length < 8
        ) {

            return res.status(400).json({
                mensagem: 'Confira nome, e-mail e senha. A senha precisa ter pelo menos 8 caracteres.'
            });

        }

        const usuario = await usuarioModel.cadastrar({
            nome,
            email,
            senha
        });

        return res.status(201).json({
            mensagem: 'Usuario cadastrado com sucesso!',
            usuario
        });

    } catch (erro) {

        console.error(erro);

        if (erro.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                mensagem: 'Este e-mail ja esta cadastrado.'
            });

        }

        return res.status(500).json({
            mensagem: 'Erro ao cadastrar usuario.'
        });

    }

};

// REALIZAR LOGIN
const login = async (req, res) => {

    try {

        const identificador =
            typeof req.body.login === 'string'
                ? req.body.login.trim()
                : (
                    typeof req.body.email === 'string'
                        ? req.body.email.trim()
                        : ''
                );

        const senha = req.body.senha;

        if (!identificador || typeof senha !== 'string' || !senha) {

            return res.status(400).json({
                mensagem: 'Informe seu usuario e sua senha.'
            });

        }

        const usuario = await usuarioModel.login({
            login: identificador,
            senha
        });

        if (!usuario) {

            return res.status(401).json({
                mensagem: 'Usuario ou senha incorretos.'
            });

        }

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            usuario
        });

    } catch (erro) {

        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });

    }

};

module.exports = {
    cadastrar,
    login
};
