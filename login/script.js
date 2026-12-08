
const formLogin = document.getElementById('form-login');

const campoLogin = document.getElementById('login');

const campoSenha = document.getElementById('senha');

const botaoMostrarSenha = document.querySelector(
    '[data-toggle-password]'
);

const botaoEnviar = formLogin.querySelector('.btn-enviar');

// CRIAR MENSAGEM
const mensagem = document.createElement('p');

mensagem.className = 'mensagem-login';

mensagem.setAttribute('role', 'status');

mensagem.setAttribute('aria-live', 'polite');

formLogin.insertBefore(mensagem, botaoEnviar);

// MOSTRAR MENSAGEM
function mostrarMensagem(texto, tipo = '') {

    mensagem.textContent = texto;

    mensagem.className = tipo
        ? `mensagem-login ${tipo}`
        : 'mensagem-login';

}

// MOSTRAR OU ESCONDER SENHA
botaoMostrarSenha.addEventListener('click', () => {

    const mostrar = campoSenha.type === 'password';

    campoSenha.type = mostrar ? 'text' : 'password';

    botaoMostrarSenha.classList.toggle(
        'is-visible',
        mostrar
    );

    botaoMostrarSenha.setAttribute(
        'aria-label',
        mostrar ? 'Ocultar senha' : 'Mostrar senha'
    );

    botaoMostrarSenha.setAttribute(
        'aria-pressed',
        String(mostrar)
    );

});

// ENVIAR LOGIN PARA O BACKEND
formLogin.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    mostrarMensagem('');

    const login = campoLogin.value.trim();

    const senha = campoSenha.value;

    if (!login || !senha) {

        mostrarMensagem(
            'Preencha seu usuario e sua senha.',
            'erro'
        );

        return;

    }

    botaoEnviar.disabled = true;

    botaoEnviar.textContent = 'Entrando...';

    try {

        const resposta = await fetch(
            '/api/usuarios/login',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    login,
                    senha
                })
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {

            throw new Error(
                resultado.mensagem || 'Erro ao realizar login.'
            );

        }

        if (!resultado.usuario) {

            throw new Error(
                'Dados do usuario nao recebidos.'
            );

        }

        // GUARDAR DADOS PUBLICOS DO USUARIO
        const usuario = {

            id: resultado.usuario.id,

            nome: resultado.usuario.nome,

            email: resultado.usuario.email,

            isadmin: Boolean(resultado.usuario.isadmin)

        };

        sessionStorage.setItem(
            'usuarioLogado',
            JSON.stringify(usuario)
        );

        mostrarMensagem(
            'Login realizado com sucesso!',
            'sucesso'
        );

        botaoEnviar.textContent = 'Acesso autorizado';

        // REDIRECIONAR
        setTimeout(() => {

            window.location.href = '/';

        }, 700);

    } catch (erro) {

        console.error('Erro no login:', erro);

        mostrarMensagem(
            erro.message || 'Erro de comunicacao com o servidor.',
            'erro'
        );

        botaoEnviar.disabled = false;

        botaoEnviar.textContent = 'envia';

    }

});
