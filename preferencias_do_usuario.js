"use strict";

// ====================== CONFIGURAÇÕES ======================
// Recupera dados do localStorage com valor padrão seguro
const configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || {};
const { s_tema_configuracao = "claro" } = configuracoes;

// ====================== FUNÇÕES ======================

/**
 * Adiciona preferências gerais de tema do usuário.
 */
const adicionar_preferencias_usuario = () => {
    const link_ = document.querySelector("#tema_");
    if (!link_) return;

    link_.setAttribute(
        "href",
        s_tema_configuracao !== "claro" ? "./preferencias_do_usuario.css" : "#"
    );
};

/**
 * Adiciona preferências específicas da interface (ex.: controles e ícones)
 */
const adicionar_preferencias_ = () => {
    const link_ = document.querySelector("#tema_");
    const img_ocultar_tela_config = document.querySelector("#img_ocultar_tela_config");
    const control_exib = document.querySelector(".control_exib");
    const control_exib_pend = document.querySelector(".control_exib_pend");

    if (!link_ || !img_ocultar_tela_config || !control_exib || !control_exib_pend) return;

    if (s_tema_configuracao !== "claro") {
        link_.setAttribute("href", "preferencias_do_usuario.css");
        control_exib.setAttribute("src", "./detalhes.svg");
        control_exib_pend.setAttribute("src", "./ocultar_b.svg");
    } else {
        link_.setAttribute("href", "#");
        img_ocultar_tela_config.setAttribute("src", "./ocultar_p.svg");
        control_exib.setAttribute("src", "./detalhes_p.svg");
        control_exib_pend.setAttribute("src", "./ocultar_p.svg");
    }
};

/**
 * Adiciona preferências específicas da tela de detalhes do usuário.
 */
const adicionar_pref_usuarios_info = () => {
    const link_ = document.querySelector("#tema_");
    const img_usuario_detalhes = document.querySelector("#img_usuario_detalhes");
    const imagem_do_usuario = document.querySelector("#imagem_do_usuario");
    const img_ocultar_tela_config = document.querySelector("#img_ocultar_tela_config");

    if (!link_ || !img_usuario_detalhes || !imagem_do_usuario || !img_ocultar_tela_config) return;

    if (s_tema_configuracao !== "claro") {
        link_.setAttribute("href", "./preferencias_do_usuario.css");
        img_usuario_detalhes.setAttribute("src", "./conta_b.svg");
        imagem_do_usuario.setAttribute("src", "./conta_b.svg");
        img_ocultar_tela_config.setAttribute("src", "./ocultar_b.svg");
    } else {
        link_.setAttribute("href", "#");
        img_usuario_detalhes.setAttribute("src", "./conta_p.svg");
        imagem_do_usuario.setAttribute("src", "./conta_p.svg");
        img_ocultar_tela_config.setAttribute("src", "./ocultar_p.svg");
    }
};

// ====================== EXPORTAÇÕES ======================
export { adicionar_preferencias_usuario, adicionar_preferencias_, adicionar_pref_usuarios_info };