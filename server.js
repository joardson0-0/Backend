require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const db = require('./config/database');

const produtoRoutes = require('./routes/produtoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Arquivos do site
app.use(express.static(path.join(__dirname, 'public')));
app.use('/login', express.static(path.join(__dirname, 'login')));

// Rotas da API
app.use('/api/produtos', produtoRoutes);
app.use('/api/usuarios', usuarioRoutes);

// Teste da API
app.get('/api', (req, res) => {
    res.status(200).json({
        mensagem: 'API funcionando!'
    });
});

// Teste do banco
app.get('/api/health', async (req, res) => {
    try {
        await db.query('SELECT 1');

        res.status(200).json({
            api: 'online',
            banco: 'conectado'
        });

    } catch (erro) {
        console.error(erro);

        res.status(503).json({
            api: 'online',
            banco: 'desconectado'
        });
    }
});

// Iniciar servidor
const PORT = Number(process.env.PORT || 3000);

async function iniciarServidor() {
    try {
        await db.query('SELECT 1');

        console.log('MySQL conectado com sucesso!');

        app.listen(PORT, () => {
            console.log(
                `Servidor rodando em http://localhost:${PORT}`
            );
        });

    } catch (erro) {
        console.error('Erro ao conectar ao MySQL:');
        console.error(erro.message);

        process.exit(1);
    }
}

iniciarServidor();