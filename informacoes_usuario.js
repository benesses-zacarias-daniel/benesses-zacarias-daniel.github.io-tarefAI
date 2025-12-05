"use strict";

// ================== IMPORTS ==================
import votar_para_index_html from "./votar_para_index_html.js";
import Tela_Detalhes_Usuario from "./tela_detalhes_usuario.js";
import { adicionar_pref_usuarios_info } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";

// ================== INICIALIZAÇÃO DA TELA ==================
const tela_detalhes_usuario = new Tela_Detalhes_Usuario();
tela_detalhes_usuario.criarTelaDetalhes();

// ================== ELEMENTOS DO DOM ==================
const area_tela_tarefai = document.querySelector(".area_tela_tarefai");
const area_tela_detalhes = document.querySelector(".area_tela_detalhes");
const btn_voltar_ = document.querySelector("#btn_voltar_");
const input_nome_usuario = document.querySelector("#input_nome_usuario");
const input_email_usuario = document.querySelector("#input_email_usuario");
const tarefas_concluidas = document.querySelector(".tarefas_concluidas");
const tarefas_pendentes = document.querySelector(".tarefas_pendentes");
const total_tarefas = document.querySelector(".total_tarefas");
const imagem_do_usuario = document.querySelector("#imagem_do_usuario");

// ================== DADOS DO USUÁRIO ==================
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const n_id_usuario = Number(dados_salvos_usuario.n_id_usuario) || 0;

// Preenche os inputs, se os dados existirem
input_email_usuario && (input_email_usuario.value = dados_salvos_usuario.s_email_usuario || "");
input_nome_usuario && (input_nome_usuario.value = dados_salvos_usuario.s_nome_usuario || "");

// ================== IMAGEM DO USUÁRIO ==================
if (dados_salvos_usuario.s_imagem_usuario && dados_salvos_usuario.s_imagem_usuario.trim() !== "#") {
    const img_usuario_detalhes = document.querySelector("#img_usuario_detalhes");
    imagem_do_usuario && imagem_do_usuario.setAttribute("src", `./${dados_salvos_usuario.s_imagem_usuario}`);
    img_usuario_detalhes && img_usuario_detalhes.setAttribute("src", `./${dados_salvos_usuario.s_imagem_usuario}`);
}

// ================== CONTADOR DE TAREFAS ==================
if (!localStorage.getItem("tarefas")) {
    localStorage.setItem("tarefas", JSON.stringify([]));
}

const actualizar_contador = () => {
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    const tarefas_usuario = tarefas.filter(t => t.n_id_usuario === n_id_usuario);

    const tarefas_p = tarefas_usuario.filter(t => t.s_status_tarefa === "pendente");
    const tarefas_c = tarefas_usuario.filter(t => t.s_status_tarefa === "concluida");

    tarefas_pendentes && (tarefas_pendentes.innerHTML = tarefas_p.length);
    tarefas_concluidas && (tarefas_concluidas.innerHTML = tarefas_c.length);
    total_tarefas && (total_tarefas.innerHTML = tarefas_usuario.length);

    const contador_salvo = {
        tarefas_concluidas: tarefas_c.length,
        tarefas_pendentes: tarefas_p.length,
        total_tarefas: tarefas_usuario.length
    };

    localStorage.setItem("contadores_", JSON.stringify(contador_salvo));
};

actualizar_contador();

// ================== FUNÇÃO PARA OCULTAR DETALHES ==================
const oculta_detalhes = (tipo_ocult, evt) => {
    evt.stopPropagation();

    if (tipo_ocult === 0) {
        tela_detalhes_usuario.ocultarVer();
    } else if (tipo_ocult === 1) {
        if (area_tela_detalhes?.classList.contains("mostrar_ocultar")) {
            tela_detalhes_usuario.ocultarVer();
        }
    }
};

// ================== EVENTOS ==================
document.addEventListener("DOMContentLoaded", () => {
    mudar_textos(1);
    adicionar_pref_usuarios_info();
});

btn_voltar_?.addEventListener("click", votar_para_index_html);
imagem_do_usuario?.addEventListener("click", (evt) => oculta_detalhes(0, evt));
area_tela_tarefai?.addEventListener("click", (evt) => oculta_detalhes(1, evt));