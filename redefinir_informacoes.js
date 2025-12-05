"use strict";

/* ================== IMPORTS ================== */
import votar_para_index_html from "./votar_para_index_html.js";
import caixa_de_mens from "./caixa_mens.js";
import { adicionar_preferencias_usuario } from "./preferencias_do_usuario.js";
import exibir_ from "./metodos_media.js";
import mudar_textos from "./traduzir.js";

/* ================== CONFIGURAÇÃO DE MENSAGENS ================== */
const config = {
    titulo: "",
    mens: "",
    tipo: 0,
    funcao_: () => { }
};

/* ================== ELEMENTOS DO DOM ================== */
const btn_voltar_ = document.querySelector("#btn_voltar_");
const nova_senh = document.querySelector("#nova_senh");
const confir_senh = document.querySelector("#confir_senh");
const senha_mostrar_nova = document.querySelector(".senha_mostrar_nova");
const senha_mostrar_conf = document.querySelector(".senha_mostrar_conf");
const redifinir_user = document.querySelector("#redifinir_user");
const redifinir_email = document.querySelector("#redifinir_email");
const imagem_perfil_input = document.querySelector(".imagem_perfil");
const imagem_do_usuario = document.querySelector("#imagem_do_usuario");
const control_exib_user = document.querySelector(".control_exib_user");
const control_exib_senha = document.querySelector(".control_exib_senha");
const ocultar_1 = document.querySelector("#ocultar_1");
const ocultar_2 = document.querySelector("#ocultar_2");
const btn_salvar = document.querySelector(".btn_salvar_info");
const btn_cancelar = document.querySelector(".btn_cancelar");

/* ================== CONFIGURAÇÕES ================== */
const configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || {};
const { s_tema_configuracao = "claro", s_idioma_configuracao = "pt" } = configuracoes;
const _idioma_ = JSON.parse(localStorage.getItem("traducoes_")) || {};

/* ================== VARIÁVEIS ================== */
let control = false;
let imagem_alterada = false;

function pegar_dados_salvos() {
    return JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
}

let n_id_usuario = pegar_dados_salvos().n_id_usuario || 1;

/* ================== INICIALIZAÇÃO ================== */
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_usuario();
    atualizar_icones_tema();
    retornar_dados_usuario();
});

/* ================== FUNÇÕES DE TEMA ================== */
function atualizar_icones_tema() {
    if (ocultar_1) ocultar_1.src = s_tema_configuracao !== "claro" ? "./detalhes.svg" : "./detalhes_p.svg";
    if (ocultar_2) ocultar_2.src = s_tema_configuracao !== "claro" ? "./ocultar_b.svg" : "./ocultar_p.svg";
}

/* ================== VOLTAR ================== */
btn_voltar_?.addEventListener("click", () => {
    votar_para_index_html();
});

/* ================== FUNÇÕES ================== */
function retornar_dados_usuario() {
    const dados = pegar_dados_salvos();

    if (!dados.s_imagem_usuario || dados.s_imagem_usuario === "#") {
        imagem_do_usuario.src = s_tema_configuracao === "escuro" ? "./conta_b.svg" : "./conta_p.svg";
        imagem_alterada = false;
    } else {
        imagem_do_usuario.src = dados.s_imagem_usuario.startsWith("data:")
            ? dados.s_imagem_usuario
            : `${dados.s_imagem_usuario}`;
        imagem_alterada = false;
    }

    atualizar_icones_tema();

    redifinir_user.value = dados.s_nome_usuario || "";
    redifinir_email.value = dados.s_email_usuario || "";
    nova_senh.value = "";
    confir_senh.value = "";
    senha_mostrar_nova.textContent = "";
    senha_mostrar_conf.textContent = "";
    control = false;
}

function converter_img_b64(destino, arquivo) {
    if (!arquivo) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
        destino.src = evt.target.result;
        control = true;
        imagem_alterada = true;
    };
    reader.readAsDataURL(arquivo);
}

/* ================== EVENTOS ================== */

btn_salvar?.addEventListener("click", () => {
    const dados_salvos_usuario = pegar_dados_salvos();

    const s_imagem_usuario = imagem_do_usuario.src;
    const s_nome_usuario = redifinir_user.value.trim();
    const s_email_usuario = redifinir_email.value.trim();
    const s_senha_usuario = nova_senh.value.trim();
    const s_conf_usuario = confir_senh.value.trim();

    const novo_usuario = {
        n_id_usuario,
        s_nome_usuario,
        s_email_usuario,
        s_imagem_usuario,
        s_senha_usuario: s_senha_usuario || dados_salvos_usuario.s_senha_usuario
    };

    localStorage.setItem("dados_salvos_usuario", JSON.stringify(novo_usuario));

    control = false;
    imagem_alterada = false;

    config.tipo = 1;
    config.titulo = "Informações Alteradas";
    config.mens = "As suas informações foram redefinidas com sucesso!";
    caixa_de_mens.mostrar_caixa(config);

    retornar_dados_usuario();
});

btn_cancelar?.addEventListener("click", () => {
    if (!control && !imagem_alterada) return;

    config.tipo = 2;
    config.funcao_ = retornar_dados_usuario;
    config.titulo = "Informações Alteradas";
    config.mens = "As suas informações foram alteradas e não salvas. Quer repor os dados antigos ou continuar editando?";
    caixa_de_mens.mostrar_caixa(config);
    caixa_de_mens.alterar_inn("Repor Dados", "Continuar Editando");
});

control_exib_senha?.addEventListener("click", (evt) => exibir_(evt, 1));
control_exib_user?.addEventListener("click", (evt) => exibir_(evt, 1));

nova_senh?.addEventListener("input", () => {
    senha_mostrar_nova.textContent = nova_senh.value;
    control = true;
});
confir_senh?.addEventListener("input", () => {
    senha_mostrar_conf.textContent = confir_senh.value;
    control = true;

    if (senha_mostrar_conf.textContent !== senha_mostrar_nova.textContent) {
        senha_mostrar_conf.classList.add("red");
        senha_mostrar_conf.classList.remove("verd");
    } else {
        senha_mostrar_conf.classList.add("verd");
        senha_mostrar_conf.classList.remove("red");
    }

    senha_mostrar_conf.style.display = senha_mostrar_conf.textContent ? "block" : "none";
});

redifinir_user?.addEventListener("input", () => {
    control = true;
});
redifinir_email?.addEventListener("input", () => {
    control = true;
});

imagem_perfil_input?.addEventListener("change", (evt) => {
    converter_img_b64(imagem_do_usuario, evt.target.files[0]);
});

mudar_textos(3);