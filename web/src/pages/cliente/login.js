"use strict";
const form = document.querySelector('#form-login');
const erroLogin = document.querySelector('#erro-login');
form.addEventListener('submit', async (event) => {
    event.preventDefault();
    limparErro();
    const email = document.getElementById('input-email').value;
    const senha = document.getElementById('input-senha').value;
    if (!verificarEmail(email) || !verificarSenha(senha)) {
        return;
    }
    try {
        const resposta = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        });
        if (resposta.ok) {
            window.location.href = 'home.html';
        }
        else {
            mostrarErro("E-mail ou senha incorretos, ou e-mail não cadastrado.");
        }
    }
    catch (error) {
        mostrarErro("Não foi possível conectar ao servidor. Tente novamente mais tarde.");
    }
});
function verificarEmail(email) {
    if (email.includes("@")) {
        return true;
    }
    mostrarErro("E-mail inválido. Verifique o endereço digitado.");
    return false;
}
function verificarSenha(senha) {
    if (senha.trim().length >= 8) {
        return true;
    }
    mostrarErro("A senha precisa ter pelo menos 8 caracteres.");
    return false;
}
function mostrarErro(mensagem) {
    erroLogin.textContent = mensagem;
    erroLogin.hidden = false;
}
function limparErro() {
    erroLogin.textContent = "";
    erroLogin.hidden = true;
}
