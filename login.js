"use strict";

/* ================== IMPORTS ================== */
import caixa_de_mens from "./caixa_mens.js";

/* ================== ELEMENTOS DO DOM ================== */
const input_usuario = document.querySelector("#input_usuario");
const input_senha = document.querySelector("#input_senha");
const btn_entrar = document.querySelector("#btn_entrar");

/* ================== CONFIGURAÇÃO INICIAL DO LOCALSTORAGE ================== */
if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify([]));
}

if (!localStorage.getItem("configuracoes")) {
    localStorage.setItem("configuracoes", JSON.stringify({
        s_tema_configuracao: "claro",
        s_idioma_configuracao: "pt"
    }));
}

if (!localStorage.getItem("traducoes_")) {
    localStorage.setItem("traducoes_", JSON.stringify({}));
}

/* ================== CONFIG CAIXA DE MENSAGEM ================== */
const config = {
    titulo: "Boa Vindas",
    mens: "Bem-vindo ao TarefAI",
    tipo: 1,
    funcao_: () => { }
};

/* ================== REDIRECIONAMENTO ================== */
const ir_para_index = () => {
    localStorage.setItem("conta_criada", "false");
    location.replace("index.html");
};

/* ================== LOGIN LOCAL ================== */
const enviar_dados_login = () => {
    try {
        const val_input_usuario = input_usuario.value.trim();
        const val_input_senha = input_senha.value.trim();

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verifica se existe usuário e senha correspondentes
        const usuario_encontrado = usuarios.find(user =>
            user.s_nome_usuario === val_input_usuario &&
            user.s_senha_usuario === val_input_senha
        );

        if (!usuario_encontrado) {
            config.titulo = "Aviso";
            config.mens = "Usuário ou senha incorretos";
            config.tipo = 1;
            config.funcao_ = () => { input_senha.value = ""; };
            return caixa_de_mens.mostrar_caixa(config);
        }

        // Salva dados do usuário na sessão
        const dados_salvos = {
            n_id_usuario: usuario_encontrado.n_id_usuario,
            s_email_usuario: usuario_encontrado.s_email_usuario || "",
            s_imagem_usuario: usuario_encontrado.s_imagem_usuario || "#",
            s_nome_usuario: usuario_encontrado.s_nome_usuario
        };

        localStorage.setItem("dados_salvos_usuario", JSON.stringify(dados_salvos));
        localStorage.setItem("sessao_ativa", "true");
        sessionStorage.setItem("msg_login", "true");

        // ================== CONFIGURAÇÕES DO USUÁRIO ==================
        let configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || [];
        if (!Array.isArray(configuracoes)) configuracoes = [configuracoes];

        // Verifica se já existe configuração para o usuário
        const config_usuario = configuracoes.find(c => c.n_id_usuario === usuario_encontrado.n_id_usuario);

        if (!config_usuario) {
            // Adiciona configuração padrão
            configuracoes.push({
                n_id_usuario: usuario_encontrado.n_id_usuario,
                s_tema_configuracao: "claro",
                s_idioma_configuracao: "pt",
                s_direcao_texto_configuracao: "ltr"
            });
        }

        localStorage.setItem("configuracoes", JSON.stringify(configuracoes));

        // ================== REDIRECIONAR ==================
        ir_para_index();

    } catch (error) {
        console.error("Erro no login local:", error);
        config.titulo = "Erro";
        config.mens = "Erro interno ao tentar efetuar login";
        config.tipo = 1;
        caixa_de_mens.mostrar_caixa(config);
    }
};

/* ================== VERIFICAÇÃO DE CAMPOS ================== */
const verificar_ = () => {
    const val_input_usuario = input_usuario.value.trim();
    const val_input_senha = input_senha.value.trim();

    if (!val_input_usuario || !val_input_senha) {
        config.titulo = "Aviso";
        config.mens = "Nenhum campo deve estar vazio";
        config.tipo = 1;
        caixa_de_mens.mostrar_caixa(config);
        return;
    }

    enviar_dados_login();
};

/* ================== EVENTOS ================== */
btn_entrar?.addEventListener("click", (evt) => {
    evt.preventDefault();
    verificar_();
});

input_senha?.addEventListener("keydown", async (evt) => {
    if (evt.key === "Enter") {
        evt.preventDefault();
        verificar_();
    }
});