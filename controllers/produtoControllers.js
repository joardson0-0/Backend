const ProdutoModel = require('../models/produtoModel');

// Validar os dados recebidos
function validarDadosProduto(dados) {
    const nome =
        typeof dados?.nome === 'string'
            ? dados.nome.trim()
            : '';

    const descricao = dados?.descricao;
    const preco = dados?.preco;

    if (!nome || nome.length > 120) {
        return {
            erro: 'Informe um nome com ate 120 caracteres.'
        };
    }

    if (
        descricao !== undefined &&
        descricao !== null &&
        typeof descricao !== 'string'
    ) {
        return {
            erro: 'A descricao deve ser um texto.'
        };
    }

    if (
        preco === undefined ||
        preco === null ||
        preco === '' ||
        !Number.isFinite(Number(preco)) ||
        Number(preco) < 0
    ) {
        return {
            erro: 'Informe um preco numerico maior ou igual a zero.'
        };
    }

    return {
        dados: {
            nome,
            descricao:
                typeof descricao === 'string'
                    ? descricao.trim() || null
                    : null,
            preco: Number(preco)
        }
    };
}

const ProdutoController = {

    // GET - listar produtos
    async listar(req, res) {
        try {
            const produtos = await ProdutoModel.listarTodos();

            return res.status(200).json(produtos);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao consultar os produtos.'
            });
        }
    },

    // GET - buscar produto por ID
    async buscarPorId(req, res) {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: 'ID invalido.'
                });
            }

            const produto = await ProdutoModel.buscarPorID(id);

            if (!produto) {
                return res.status(404).json({
                    mensagem: 'Produto nao encontrado.'
                });
            }

            return res.status(200).json(produto);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao consultar o produto.'
            });
        }
    },

    // POST - cadastrar produto
    async criar(req, res) {
        try {
            const validacao = validarDadosProduto(req.body);

            if (validacao.erro) {
                return res.status(400).json({
                    mensagem: validacao.erro
                });
            }

            const id = await ProdutoModel.criar(validacao.dados);

            return res.status(201).json({
                mensagem: 'Produto cadastrado com sucesso!',
                id,
                produto: {
                    id,
                    ...validacao.dados
                }
            });

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao cadastrar produto.'
            });
        }
    },

    // PUT - atualizar produto
    async atualizar(req, res) {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: 'ID invalido.'
                });
            }

            const validacao = validarDadosProduto(req.body);

            if (validacao.erro) {
                return res.status(400).json({
                    mensagem: validacao.erro
                });
            }

            const produtoExistente =
                await ProdutoModel.buscarPorID(id);

            if (!produtoExistente) {
                return res.status(404).json({
                    mensagem: 'Produto nao encontrado.'
                });
            }

            await ProdutoModel.atualizar(
                id,
                validacao.dados
            );

            return res.status(200).json({
                mensagem: 'Produto atualizado com sucesso!',
                produto: {
                    id,
                    ...validacao.dados
                }
            });

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao atualizar produto.'
            });
        }
    },

    // DELETE - excluir produto
    async excluir(req, res) {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: 'ID invalido.'
                });
            }

            const quantidadeExcluida =
                await ProdutoModel.excluir(id);

            if (quantidadeExcluida === 0) {
                return res.status(404).json({
                    mensagem: 'Produto nao encontrado.'
                });
            }

            return res.status(200).json({
                mensagem: 'Produto excluido com sucesso!'
            });

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao excluir produto.'
            });
        }
    }

};

module.exports = ProdutoController;