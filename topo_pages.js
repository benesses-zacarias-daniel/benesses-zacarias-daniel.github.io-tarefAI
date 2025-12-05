"use strict";

// ====================== ELEMENTOS BASE ======================
const destino = document.querySelector(".area_tela_tarefai");
const destino_estilo = document.head;

// ====================== CONFIGURAÇÕES ======================
// Garantir que nunca seja null e definir valores padrão
const dados_config_usuario = JSON.parse(localStorage.getItem("configuracoes")) || {};
const { s_tema_configuracao = "claro" } = dados_config_usuario;

// ====================== CARREGAR CSS ======================
const estilo = `<link rel="stylesheet" href="./topo_pages.css">`;
console.log("Topo Criado!");
destino_estilo.insertAdjacentHTML("beforeend", estilo);

// ====================== FUNÇÕES AUXILIARES ======================
const criar_divs = (cl) => Object.assign(document.createElement("div"), { className: cl });
const criar_btns = (inner, cl) => {
    const btn = Object.assign(document.createElement("button"), { className: cl });
    btn.innerHTML = inner;
    return btn;
};
const criar_p = (inner) => Object.assign(document.createElement("p"), { innerHTML: inner });
const criar_img = (src, cl = "") => {
    const img = document.createElement("img");
    img.src = src;
    if (cl) img.className = cl;
    return img;
};

// ====================== CRIAR TOPO ======================
const criar_topo = () => {
    const area_topo = criar_divs("area_topo");
    const titulo_topo = criar_divs("titulo_topo");

    // Logo
    const img_logo = criar_img("./logo_b_.png", "logo_");
    if (s_tema_configuracao !== "claro") img_logo.src = "./logo_p_.jpg";

    // Título
    const p_titulo = criar_p("TarefAI");
    p_titulo.className = "titulo_app";

    // Botão Voltar
    const area_btn_s_d = criar_divs("area_btn_s_d");
    const btn_voltar = criar_btns("", "btn_voltar_ btn_fundo_voltar");
    btn_voltar.id = "btn_voltar_";
    btn_voltar.appendChild(criar_p("Voltar"));
    area_btn_s_d.appendChild(btn_voltar);

    // Montagem
    titulo_topo.append(img_logo, p_titulo);
    area_topo.append(titulo_topo, area_btn_s_d);
    destino.prepend(area_topo);

    // Event listener
    btn_voltar.addEventListener("click", () => area_topo.classList.toggle("mostrar_ocultar"));
};

// ====================== INICIALIZAÇÃO ======================
criar_topo();