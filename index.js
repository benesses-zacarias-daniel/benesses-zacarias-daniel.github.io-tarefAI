"use strict"
import Tela_de_Configuracoes from "./tela_configuracoes.js";
import { adicionar_preferencias_ } from "./preferencias_do_usuario.js";
import exibir_ from "./metodos_media.js";
import mudar_textos from "./traduzir.js";

/* ================== INICIALIZAÇÃO ================== */

const tela_de_config = new Tela_de_Configuracoes();
tela_de_config.criar_tela_configuracoes();

const tela = document.querySelector(".tela_de_definicoes");
const area_tela_tarefai = document.querySelector(".area_tela_tarefai");
const btn_configuracoes = document.querySelector(".btn_configuracoes");
const tarefas_pendentes = document.querySelector("#tarefas_pendentes");
const tarefas_conluidas = document.querySelector("#tarefas_conluidas");
const btn_sair = document.querySelector(".btn_sair");
const delect_con = document.querySelector("#delect_con");
const delect_pend = document.querySelector("#delect_pend");
const img_delete_todas = [...document.querySelectorAll(".img_delete_todas")];
const input_tarefa = document.querySelector("#input_tarefa");
const btn_add_tarefa = document.querySelector("#btn_add_tarefa");
const control_exib = document.querySelector(".control_exib");
const control_exib_pend = document.querySelector(".control_exib_pend");

/* ================== SESSÃO ================== */

// Garantindo que dados_salvos_usuario não seja nulo
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const sessao_ativa = localStorage.getItem("sessao_ativa");

if (!dados_salvos_usuario.n_id_usuario || !sessao_ativa) {
    location.replace("./login.html");
}

const { n_id_usuario, s_nome_usuario } = dados_salvos_usuario;

/* ================== BANCO LOCAL ================== */

if (!localStorage.getItem("tarefas")) {
    localStorage.setItem("tarefas", JSON.stringify([]));
}

/* ================== CONFIGURAÇÕES ================== */

// Valores padrão caso não existam no localStorage
const configuracoes = JSON.parse(localStorage.getItem("configuracoes"));
const { s_tema_configuracao, s_idioma_configuracao } = configuracoes || { s_tema_configuracao: "claro", s_idioma_configuracao: "pt" };

/* ================== CRIADORES ================== */

const criador_img = (src) => {
    const img = document.createElement("img");
    img.setAttribute("src", src);
    return img;
};

const criador_divs = (cl) => {
    const div = document.createElement("div");
    div.setAttribute("class", cl);
    return div;
};

const criador_ps = (inner) => {
    const p = document.createElement("p");
    p.innerHTML = inner;
    return p;
};

/* ================== MENSAGENS ================== */

const config = {
    titulo: "",
    mens: "",
    tipo: 0,
    funcao_: () => { }
};

/* ================== UTILITÁRIOS ================== */

const login_redirecionar = () => {
    sessionStorage.clear();
    location.replace("./login.html");
};

const ocultar = () => {
    tela.classList.toggle("mostrar_ocultar");
};

/* ================== TEMA ÍCONES ================== */
if (s_tema_configuracao === "escuro") {
    delect_con.setAttribute("src", "./delete_b.svg");
    delect_pend.setAttribute("src", "./delete_b.svg");
}
/* ================== CRUD LOCAL ================== */

const salvarTarefas = (tarefas) => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
};

const obterTarefas = () => {
    return JSON.parse(localStorage.getItem("tarefas")) || [];
};

const gerarIdTarefa = () => {
    return Date.now();
};

/* ================== CONCLUIR TAREFA ================== */

const control_con_tarefa = (p_tarefa_p, div_tarefa_p) => {
    const tarefas = obterTarefas();
    const id = Number(p_tarefa_p.id);

    const tarefa = tarefas.find(t => t.n_id_tarefa === id);
    if (tarefa) {
        tarefa.s_status_tarefa = "concluida";
        salvarTarefas(tarefas);
        location.reload();
    }
};

/* ================== CRIAR TAREFA ================== */

const control_tarefas = (tarefa_nova) => {
    const tarefas = obterTarefas();

    const nova = {
        n_id_tarefa: gerarIdTarefa(),
        n_id_usuario,
        s_titulo_tarefa: tarefa_nova,
        s_status_tarefa: "pendente"
    };

    tarefas.push(nova);
    salvarTarefas(tarefas);

    input_tarefa.value = "";
    location.reload();
};

/* ================== DELETAR ================== */

const control_delete = (id, tipo) => {
    let tarefas = obterTarefas();

    if (tipo === 0) {
        tarefas = tarefas.filter(t => t.n_id_tarefa !== id);
    }

    if (tipo === 1) {
        tarefas = tarefas.filter(t => !(t.n_id_usuario === n_id_usuario && t.s_status_tarefa === "pendente"));
    }

    if (tipo === 2) {
        tarefas = tarefas.filter(t => !(t.n_id_usuario === n_id_usuario && t.s_status_tarefa === "concluida"));
    }

    salvarTarefas(tarefas);
    location.reload();
};

/* ================== CARREGAR TAREFAS ================== */

const carregarTarefas = () => {
    const tarefas = obterTarefas().filter(t => t.n_id_usuario === n_id_usuario);

    tarefas.forEach(tarefa => {
        const p = criador_ps(tarefa.s_titulo_tarefa);
        p.setAttribute("id", tarefa.n_id_tarefa);

        const div = criador_divs(
            tarefa.s_status_tarefa === "pendente"
                ? "nova_forma borda_pen espacar"
                : "nova_forma borda_con espacar"
        );

        const div1 = criador_divs("div_1 cursor_pointer");
        const div2 = criador_divs("div_2 cursor_pointer");

        const imgCheck = criador_img(
            tarefa.s_status_tarefa === "pendente"
                ? (s_tema_configuracao !== "claro" ? "./tarefa_n_b.svg" : "./tarefa_n.svg")
                : (s_tema_configuracao !== "claro" ? "./tarefa_f_b.svg" : "./tarefa_f_p_q.svg")
        );

        const imgDelete = criador_img(
            s_tema_configuracao !== "claro" ? "./delete_forever.svg" : "./delete_forever_24.svg"
        );

        div1.appendChild(imgCheck);
        div1.appendChild(p);
        div2.appendChild(imgDelete);

        div.appendChild(div1);
        div.appendChild(div2);

        if (tarefa.s_status_tarefa === "pendente") {
            tarefas_pendentes.appendChild(div);
        } else {
            tarefas_conluidas.appendChild(div);
        }

        imgCheck.addEventListener("click", () => control_con_tarefa(p, div));
        p.addEventListener("click", () => control_con_tarefa(p, div));
        imgDelete.addEventListener("click", () => control_delete(tarefa.n_id_tarefa, 0));
    });
};

/* ================== EVENTOS ================== */

input_tarefa.addEventListener("input", (evt) => {
    const valor = input_tarefa.value.trim();
    if (!valor) {
        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.add("btn_desa_p");
            btn_add_tarefa.classList.remove("btn_desa");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
            btn_add_tarefa.classList.remove("btn_desa_p");
        }
    } else {
        btn_add_tarefa.classList.remove("btn_desa");
        btn_add_tarefa.classList.remove("btn_desa_p");
    }
});

input_tarefa.addEventListener("keyup", (evt) => {
    if (evt.key === "Enter" && input_tarefa.value.trim()) {
        control_tarefas(input_tarefa.value.trim());
        config.tipo = 1;
        if (s_idioma_configuracao !== "pt") {
            config.mens = `${_idioma_.index.msg_conf_add}`;
            config.titulo = _idioma_.index.titulo_conf;
        } else {
            config.mens = "Tarefa Adicionada Com Sucesso. Verifique A Área de Tarefas Pendentes";
            config.titulo = "Sucesso";
        }

        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.add("btn_desa_p");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
        }
    }
    evt.preventDefault();
});

btn_add_tarefa.addEventListener("click", () => {
    if (btn_add_tarefa.classList.contains("btn_desa") || btn_add_tarefa.classList.contains("btn_desa_p")) {
        input_tarefa.focus();
    } else {
        control_tarefas(input_tarefa.value.trim());
        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.add("btn_desa_p");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
        }
    }
});

btn_configuracoes.addEventListener("click", (evt) => {
    evt.stopPropagation();
    ocultar();
});

btn_sair.addEventListener("click", login_redirecionar);

delect_pend.addEventListener("click", () => control_delete(null, 1));
delect_con.addEventListener("click", () => control_delete(null, 2));

control_exib.addEventListener("click", (evt) => exibir_(evt, 0));
control_exib_pend.addEventListener("click", (evt) => exibir_(evt, 0));

area_tela_tarefai.addEventListener("click", (evt) => {
    evt.stopPropagation();
    if (tela.classList.contains("mostrar_ocultar")) {
        ocultar();
    }
});

/* ================== INICIALIZAÇÃO ================== */

document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_();
    mudar_textos(0);
    carregarTarefas();
    input_tarefa.focus();
});

obterTarefas();