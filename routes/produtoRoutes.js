const express = require('express');

const router = express.Router();

const ProdutoController = require(
    '../controllers/produtoControllers'
);

// READ - listar produtos
router.get('/', ProdutoController.listar);

// READ - buscar produto por ID
router.get('/:id', ProdutoController.buscarPorId);

// CREATE - cadastrar produto
router.post('/', ProdutoController.criar);

// UPDATE - atualizar produto
router.put('/:id', ProdutoController.atualizar);

// DELETE - excluir produto
router.delete('/:id', ProdutoController.excluir);

module.exports = router;