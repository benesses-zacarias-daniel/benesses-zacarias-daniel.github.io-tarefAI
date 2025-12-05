"use strict";

// ================== IMPORTS ==================
import votar_para_index_html from "./votar_para_index_html.js";
import { adicionar_preferencias_usuario } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";

// ================== DADOS DO USUÁRIO ==================
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const n_id_usuario = Number(dados_salvos_usuario.n_id_usuario) || 0;

// ================== ELEMENTOS DO DOM ==================
const btn_voltar_ = document.querySelector("#btn_voltar_");
const container_tarefas = document.querySelector(".container_tarefas");
const input_tarefa_pesq = document.querySelector("#input_tarefa_pesq");

const todas_t = document.querySelector("#todas_t");
const con_t = document.querySelector("#con_t");
const pen_t = document.querySelector("#pen_t");

// ================== CONFIGURAÇÕES ==================
// Agora assume um objeto único, com valores padrão se não existir
const configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || {};
const s_tema_configuracao = configuracoes.s_tema_configuracao || "claro";

// ================== GARANTIR BANCO DE TAREFAS ==================
if (!localStorage.getItem("tarefas")) {
    localStorage.setItem("tarefas", JSON.stringify([]));
}

// ================== EVENTO BOTÃO VOLTAR ==================
btn_voltar_?.addEventListener("click", votar_para_index_html);

// ================== CRIADORES DE ELEMENTOS ==================
const criar_img = (src) => {
    const img = document.createElement("img");
    img.src = src;
    return img;
};

const criar_div = (className) => {
    const div = document.createElement("div");
    div.className = className;
    return div;
};

const criar_p = (texto) => {
    const p = document.createElement("p");
    p.innerHTML = texto;
    return p;
};

// ================== FUNÇÕES DE TAREFAS ==================
const carregarTarefas = () => {
    container_tarefas.innerHTML = "";

    const todas_tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    const tarefas_usuario = todas_tarefas.filter(t => t.n_id_usuario === n_id_usuario);

    const pendentes = tarefas_usuario.filter(t => t.s_status_tarefa === "pendente");
    const concluidas = tarefas_usuario.filter(t => t.s_status_tarefa === "concluida");

    // Alterna entre pendentes e concluídas
    const alternancia = [];
    const maxLen = Math.max(pendentes.length, concluidas.length);

    for (let i = 0; i < maxLen; i++) {
        if (i < pendentes.length) alternancia.push(pendentes[i]);
        if (i < concluidas.length) alternancia.push(concluidas[i]);
    }

    alternancia.forEach(tarefa => {
        let imgSrc = "";
        let divClass = "";

        if (tarefa.s_status_tarefa === "pendente") {
            imgSrc = s_tema_configuracao !== "claro" ? "tarefa_n_b.svg" : "tarefa_n.svg";
            divClass = "tarefa_filtrada pesq_tarefa pen_tarefa espacar_t fundo_borda";
        } else {
            imgSrc = s_tema_configuracao !== "claro" ? "tarefa_f_b.svg" : "tarefa_f_p_q.svg";
            divClass = "tarefa_filtrada pesq_tarefa con_tarefa espacar_t fundo_borda";
        }
        const div = criar_div(divClass);
        const img = criar_img(imgSrc);
        const p = criar_p(tarefa.s_titulo_tarefa);

        div.appendChild(img);
        div.appendChild(p);
        container_tarefas.appendChild(div);
    });
};

// ================== FILTRO POR STATUS ==================
const filtrar_tarefa_input = (target) => {
    const pen_tarefas = document.querySelectorAll(".pen_tarefa");
    const con_tarefas = document.querySelectorAll(".con_tarefa");

    if (target.id === "con_t") {
        pen_tarefas.forEach(t => t.classList.add("ocultar"));
        con_tarefas.forEach(t => t.classList.remove("ocultar"));
    } else if (target.id === "pen_t") {
        pen_tarefas.forEach(t => t.classList.remove("ocultar"));
        con_tarefas.forEach(t => t.classList.add("ocultar"));
    } else {
        pen_tarefas.forEach(t => t.classList.remove("ocultar"));
        con_tarefas.forEach(t => t.classList.remove("ocultar"));
    }
};

// ================== FILTRO POR TEXTO ==================
const filtrar_input = (evt) => {
    const filtro = evt.target.value.toUpperCase();
    const tarefas = [...document.querySelectorAll(".pesq_tarefa")];

    tarefas.forEach(tarefa => {
        const texto = tarefa.children[1]?.innerHTML.toUpperCase() || "";
        tarefa.classList.toggle("ocultar", !texto.includes(filtro));
    });
};

// ================== EVENTOS DE FILTRO ==================
con_t?.addEventListener("click", (evt) => filtrar_tarefa_input(evt.target));
pen_t?.addEventListener("click", (evt) => filtrar_tarefa_input(evt.target));
todas_t?.addEventListener("click", (evt) => filtrar_tarefa_input(evt.target));
input_tarefa_pesq?.addEventListener("input", filtrar_input);

// ================== INICIALIZAÇÃO ==================
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_usuario();
    mudar_textos(2);
    carregarTarefas();
});