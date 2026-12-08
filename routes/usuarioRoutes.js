const express = require('express');

const router = express.Router();

const usuarioController = require(
    '../controllers/usuarioController'
);

// POST - cadastrar usuário
router.post(
    '/cadastrar',
    usuarioController.cadastrar
);

// POST - realizar login
router.post(
    '/login',
    usuarioController.login
);

module.exports = router;