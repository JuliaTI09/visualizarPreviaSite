document.addEventListener("DOMContentLoaded", () => {

    const formRecuperar = document.getElementById("form-recuperar");
    const areaRecuperacao = document.getElementById("area-recuperacao");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");
    const btnEnviar = document.getElementById("btn-enviar-link");

    if (formRecuperar) {

        // Transformamos a função de envio em 'async' para lidar com requisições reais
        formRecuperar.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = document.getElementById("email-recuperacao").value;

            if (email.trim() === "") {
                alert("Por favor, insira um e-mail válido.");
                return;
            }

            // Estado de carregamento (Loading)
            btnEnviar.textContent = "Processando...";
            btnEnviar.style.opacity = "0.7";
            btnEnviar.style.cursor = "not-allowed";
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert("Por favor, insira um endereço de e-mail válido.");
                return;
            }
            btnEnviar.disabled = true;

            try {
                // Exemplo de como ficará sua lógica quando integrar o servidor:
                const resposta = await fetch('http://127.0.0.1:3000/api/recuperar-senha', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                });

                // A chave de ouro é verificar se a resposta foi bem-sucedida:
                if (!resposta.ok) {
                    const erroData = await resposta.json();
                    throw new Error(erroData.erro || "Falha no servidor");
                }

                // Se chegou aqui, é porque a resposta foi 200 OK
                areaRecuperacao.classList.add("ocultar-form");
                mensagemSucesso.style.display = "block";
                await simularBackend();

                // Lógica de sucesso caso a requisição funcione
                areaRecuperacao.classList.add("ocultar-form");
                mensagemSucesso.style.display = "block";

            } catch (erro) {
                // Tratamento de erros do servidor (Timeout, 500, 404, etc)
                console.error(erro);
                alert("Ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.");

                // Restaura o botão para o usuário tentar de novo
                btnEnviar.textContent = "Enviar link de recuperação";
                btnEnviar.style.opacity = "1";
                btnEnviar.style.cursor = "pointer";
                btnEnviar.disabled = false;
            }
        });
    }
});

/**
 * Função de Mock (Simulação)
 * Ela retorna uma Promise, simulando exatamente o comportamento de um 'fetch' real.
 * Isso permite que a lógica principal acima fique estruturada para produção.
 */
function simularBackend() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ status: 200, mensagem: "Sucesso" });
        }, 1500);
    });
}