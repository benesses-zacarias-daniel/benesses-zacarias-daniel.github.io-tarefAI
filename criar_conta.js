"use strict";

// ================== IMPORTS ==================
import caixa_de_mens from "./caixa_mens.js";

// ================== ELEMENTOS DO DOM ==================
const input_usuario_email = document.querySelector("#input_usuario_email");
const input_senha = document.querySelector("#input_senha");
const input_senha_confirm = document.querySelector("#input_senha_confirm");
const input_usuario = document.querySelector("#input_usuario");
const btn_criar_conta = document.querySelector("#btn_criar_conta");

// ================== FUNÇÃO AUXILIAR ==================
const ir_para_index = () => location.replace("index.html");

const config = {
    titulo: "",
    mens: "",
    tipo: 0,
    funcao_: () => { }
};

// ================== GARANTIR BANCOS ==================

// Garante usuários como array
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
localStorage.setItem("usuarios", JSON.stringify(usuarios));

// Garante configurações como array
let configuracoes = [];
try {
    const confLS = JSON.parse(localStorage.getItem("configuracoes"));
    if (Array.isArray(confLS)) configuracoes = confLS;
    else if (confLS) configuracoes = [confLS];
} catch {
    configuracoes = [];
}
localStorage.setItem("configuracoes", JSON.stringify(configuracoes));

// ================== EVENTO: CRIAR CONTA ==================
btn_criar_conta?.addEventListener("click", () => {

    const nome_usuario = input_usuario.value.trim();
    const email_usuario = input_usuario_email.value.trim().toLowerCase();
    const senha = input_senha.value.trim();
    const senha_conf = input_senha_confirm.value.trim();

    // ================== VALIDAÇÕES ==================
    if (!nome_usuario || !email_usuario || !senha || !senha_conf) {
        config.titulo = "Campos Vazios";
        config.mens = "Preencha todos os campos.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    if (senha.length < 8 || senha.length > 16) {
        config.titulo = "Senha Inválida";
        config.mens = "A senha deve ter entre 8 e 16 caracteres.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    if (senha !== senha_conf) {
        config.titulo = "Erro";
        config.mens = "As senhas não coincidem.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    if (!email_usuario.endsWith("@gmail.com")) {
        config.titulo = "Email Inválido";
        config.mens = "O email deve terminar com @gmail.com.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    // ================== VERIFICAÇÕES NO BANCO ==================
    if (usuarios.some(u => u.s_email_usuario.toLowerCase() === email_usuario)) {
        config.titulo = "Duplicado";
        config.mens = "Email já cadastrado.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    if (usuarios.some(u => u.s_nome_usuario.toLowerCase() === nome_usuario.toLowerCase())) {
        config.titulo = "Duplicado";
        config.mens = "Nome de usuário já cadastrado.";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    // ================== CRIA NOVO USUÁRIO ==================
    const novo_usuario = {
        n_id_usuario: Date.now(),
        s_nome_usuario: nome_usuario,
        s_senha_usuario: senha,
        s_email_usuario: email_usuario,
        s_imagem_usuario: "#"
    };

    usuarios.push(novo_usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // ================== CONFIGURAÇÕES DO USUÁRIO ==================
    configuracoes.push({
        n_id_usuario: novo_usuario.n_id_usuario,
        s_tema_configuracao: "claro",
        s_idioma_configuracao: "pt"
    });
    localStorage.setItem("configuracoes", JSON.stringify(configuracoes));

    // ================== SALVAR SESSÃO ==================
    localStorage.setItem("dados_salvos_usuario", JSON.stringify({
        n_id_usuario: novo_usuario.n_id_usuario,
        s_imagem_usuario: "#",
        s_email_usuario: novo_usuario.s_email_usuario,
        s_nome_usuario: novo_usuario.s_nome_usuario
    }));

    localStorage.setItem("conta_criada", "true");
    localStorage.setItem("sessao_ativa", "true");
    sessionStorage.setItem("msg_login", "false");

    // ================== REDIRECIONAR ==================
    ir_para_index();
});