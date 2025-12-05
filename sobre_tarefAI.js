"use strict";

/* ================== IMPORTS ================== */
import votar_para_index_html from "./votar_para_index_html.js";
import Tela_Dev from "tela_dev.js";
import { adicionar_preferencias_ } from "./preferencias_do_usuario.js";
import exibir_ from "./metodos_media.js";
import mudar_textos from "./traduzir.js";

/* ================== INICIALIZAÇÃO ================== */
const tela_ = new Tela_Dev();
tela_.criar_tela_configuracoes();

/* ================== ELEMENTOS DO DOM ================== */
const btn_voltar_ = document.querySelector("#btn_voltar_");
const btn_detalhes_dev = document.querySelector(".btn_detalhes_dev");
const area_tela_tarefai = document.querySelector("#area_tela_tarefai");
const area_tela_dev = document.querySelector(".area_tela_dev");
const control_exib_dev = document.querySelector(".control_exib_dev");
const control_exib_pend = document.querySelector(".control_exib_pend");

/* ================== CONFIGURAÇÕES ================== */
const configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || {};
const s_tema_configuracao = configuracoes.s_tema_configuracao || "claro";

/* ================== FUNÇÕES ================== */

// Alterna a visibilidade da tela de detalhes do desenvolvedor
const ocultar_tela_dev = () => {
    area_tela_dev.classList.toggle("mostrar_ocultar");
};

/* ================== EVENTOS ================== */

// Adicionar preferências do usuário ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_();
});

// Mostrar/ocultar detalhes do desenvolvedor
btn_detalhes_dev.addEventListener("click", (evt) => {
    evt.preventDefault();
    evt.stopPropagation();
    ocultar_tela_dev();
});

// Fechar detalhes se clicar fora
area_tela_tarefai.addEventListener("click", (evt) => {
    evt.stopPropagation();
    if (area_tela_dev.classList.contains("mostrar_ocultar")) {
        ocultar_tela_dev();
    }
});

// Voltar para a tela principal
btn_voltar_.addEventListener("click", () => {
    votar_para_index_html();
});

// Mostrar/ocultar conteúdo específico
control_exib_dev.addEventListener("click", (evt) => exibir_(evt, 2));
control_exib_pend.addEventListener("click", (evt) => exibir_(evt, 2));

// Inicializar tradução
mudar_textos(7);