"use strict";

/* ================== IMPORTS ================== */
import votar_para_index_html from "./votar_para_index_html.js";
import mudar_textos from "./traduzir.js";

/* ================== SELETORES ================== */
const btn_voltar_ = document.querySelector("#btn_voltar_");
const claro = document.querySelector("#claro");
const escuro = document.querySelector("#escuro");
const select_ling = document.querySelector("#select_ling");
const pt = document.querySelector(".pt");
const ing = document.querySelector(".ing");
const fr = document.querySelector(".fr");
const esp = document.querySelector(".esp");
const btn_salvar = document.querySelector(".btn_salvar");
const btn_cancelar = document.querySelector(".btn_cancelar");

/* ================== DADOS ================== */
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const dados_config_usuario = JSON.parse(localStorage.getItem("configuracoes")) || {};
let {
    s_tema_configuracao = "claro",
    n_id_configuracao = 1,
    s_idioma_configuracao = "pt"
} = dados_config_usuario;
const n_id_usuario = dados_salvos_usuario.n_id_usuario || 1;

/* ================== FUNÇÕES ================== */

// Aplica preferências do usuário
const adicionar_preferencias_usuario = () => {
    const link_ = document.querySelector("#tema_");

    // Tema
    if (s_tema_configuracao !== "claro") {
        link_.setAttribute("href", "./preferencias_do_usuario.css");
        escuro.checked = true;
    } else {
        link_.setAttribute("href", "#");
        claro.checked = true;
    }

    // Idioma
    switch (s_idioma_configuracao) {
        case "ing":
            ing.selected = true;
            mudar_textos(6);
            break;
        case "fr":
            fr.selected = true;
            mudar_textos(6);
            break;
        case "esp":
            esp.selected = true;
            mudar_textos(6);
            break;
        default:
            pt.selected = true;
            break;
    }
};

// Salva alterações no localStorage
const salvar_alteracoes = () => {
    const val_tema = document.querySelector(`input[type="radio"]:checked`).id;
    const val_idioma = select_ling.value;

    const nova_config = {
        n_id_usuario,
        n_id_configuracao,
        s_tema_configuracao: val_tema,
        s_idioma_configuracao: val_idioma
    };

    localStorage.setItem("configuracoes", JSON.stringify(nova_config));

    // Atualiza variáveis globais
    s_tema_configuracao = val_tema;
    s_idioma_configuracao = val_idioma;

    adicionar_preferencias_usuario();
    location.reload();
};

// Cancela alterações e restaura preferências atuais
const cancelar_alteracoes = () => {
    adicionar_preferencias_usuario();
    if (s_tema_configuracao !== "claro") {
        btn_salvar.classList.add("btn_desa_p");
        btn_salvar.classList.remove("btn_desa");
    } else {
        btn_salvar.classList.add("btn_desa");
        btn_salvar.classList.remove("btn_desa_p");
    }
};

/* ================== EVENTOS ================== */

// Inicialização
document.addEventListener("DOMContentLoaded", () => adicionar_preferencias_usuario());

// Voltar para index
btn_voltar_.addEventListener("click", votar_para_index_html);

// Botões
btn_salvar.addEventListener("click", salvar_alteracoes);
btn_cancelar.addEventListener("click", cancelar_alteracoes);

// Habilitar botão salvar ao mudar tema
document.querySelectorAll(`input[type="radio"]`).forEach(rad => {
    rad.addEventListener("click", () => btn_salvar.classList.remove("btn_desa", "btn_desa_p"));
});

// Habilitar botão salvar ao mudar idioma
select_ling.addEventListener("change", () => btn_salvar.classList.remove("btn_desa", "btn_desa_p"));
