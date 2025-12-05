"use strict";

// ================== IMPORTS ==================
import votar_para_index_html from "./votar_para_index_html.js";
import { adicionar_preferencias_usuario } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";

// ================== ELEMENTOS DO DOM ==================
const btn_voltar_ = document.querySelector("#btn_voltar_");
const nome_de_usuario = document.querySelector("#user_nome");
const email_user = document.querySelector("#email_user");
const input_id_usuario = document.querySelector("#input_id_usuario");

// ================== DADOS DO USUÁRIO LOGADO ==================
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const id_usuario = Number(dados_salvos_usuario.n_id_usuario) || 0;

// ================== GARANTIR ARRAY DE USUÁRIOS NO LOCALSTORAGE ==================
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// ADICIONAR USUÁRIO LOGADO SE NÃO EXISTIR
if (!usuarios.some(u => Number(u.n_id_usuario) === id_usuario)) {
    usuarios.push(dados_salvos_usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// ================== FUNÇÃO: VOLTAR PARA PÁGINA PRINCIPAL ==================
btn_voltar_?.addEventListener("click", votar_para_index_html);

// ================== FUNÇÃO: CARREGAR DADOS DO USUÁRIO ==================
const retornar_dados_usuario = () => {
    try {
        usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuario = usuarios.find(u => Number(u.n_id_usuario) === id_usuario);

        if (!usuario) {
            console.warn("Usuário não encontrado no LocalStorage.");
            return;
        }

        // Preenchendo os campos com valores padrão caso sejam nulos
        nome_de_usuario.value = usuario.s_nome_usuario || "";
        email_user.value = usuario.s_email_usuario || "";
        input_id_usuario.value = usuario.n_id_usuario || "";

        console.log("Dados do usuário carregados:", usuario);

    } catch (error) {
        console.error("Erro ao obter os dados do usuário:", error);
    }
};

// ================== INICIALIZAÇÃO ==================
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_usuario();
    retornar_dados_usuario();
    mudar_textos(4);
});