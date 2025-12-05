"use strict";

// Recuperar dados do usuário do localStorage
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario"));
const n_id_usuario = dados_salvos_usuario?.n_id_usuario || 1;

// Dados iniciais da tela
const dados_detalhes = {
    n_id_usuario,
    s_imagem_usuario: "./conta_p.svg", // Imagem padrão
    ano: 2025,
    mes: 0, // Janeiro
    dia: 1,
    hora: 0,
    minu: 0,
    seg: 0
};

// Recuperar dados armazenados anteriormente
const dados_armazenados = JSON.parse(localStorage.getItem("dados_tela_detalhes"));
if (dados_armazenados && dados_armazenados.n_id_usuario === n_id_usuario) {
    Object.assign(dados_detalhes, dados_armazenados);
} else {
    localStorage.setItem("dados_tela_detalhes", JSON.stringify(dados_detalhes));
}

class Tela_Detalhes_Usuario {
    constructor() {
        this.body = document.body;
        this.area_tela_dev = null;

        // Adiciona CSS da tela sem sobrescrever outros estilos
        const linkEstilo = document.createElement("link");
        linkEstilo.rel = "stylesheet";
        linkEstilo.href = "./tela_detalhes_usuario.css";
        document.head.appendChild(linkEstilo);

        console.log("Tela de Detalhes do Usuário Inicializada!");
    }

    // Criação de elementos genéricos
    criarDiv(classe) {
        const div = document.createElement("div");
        div.className = classe;
        return div;
    }

    criarBtn(texto, classe) {
        const btn = document.createElement("button");
        btn.className = classe;
        btn.innerHTML = texto;
        return btn;
    }

    criarParagrafo(classe, texto) {
        const p = document.createElement("p");
        p.className = classe;
        p.innerHTML = texto;
        return p;
    }

    criarImagem(src, id = null) {
        const img = document.createElement("img");
        img.src = src;
        if (id) img.id = id;
        return img;
    }

    criarTelaDetalhes() {
        this.area_tela_dev = this.criarDiv("area_tela_detalhes tela_dev_confi_user");

        const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const texto_mes = meses[dados_detalhes.mes] || "Janeiro";

        // Botão Voltar
        const divVoltar = this.criarDiv("div_voltar_");
        const btnVoltar = this.criarBtn("", "btn_ocultar btn_tela_dev btn_config_ocult");
        const imgVoltar = this.criarImagem("./ocultar_p.svg", "img_ocultar_tela_config");
        btnVoltar.appendChild(imgVoltar);
        divVoltar.appendChild(btnVoltar);

        // Área Detalhes
        const divDetalhes = this.criarDiv("div_detalhes");
        const divImagem = this.criarDiv("div_detalhes_img");
        const imagemUsuario = this.criarImagem(dados_detalhes.s_imagem_usuario, "img_usuario_detalhes");
        divImagem.appendChild(imagemUsuario);

        const divInfo = this.criarDiv("div_detalhes_inf");
        const pInfo = this.criarParagrafo("info", "<i>Informações de Criação da Conta</i>");
        pInfo.style.textAlign = "center";
        const pAno = this.criarParagrafo("ano", `*Ano: ${dados_detalhes.ano}`);
        const pMes = this.criarParagrafo("mes", `*Mês: ${texto_mes}`);
        const pDia = this.criarParagrafo("dia", `*Dia: ${dados_detalhes.dia}`);
        const pTempo = this.criarParagrafo("tempo", `*Tempo: ${dados_detalhes.hora} h : ${dados_detalhes.minu} min : ${dados_detalhes.seg} s`);
        const pId = this.criarParagrafo("id_user", `*Meu Id de Usuário: ${dados_detalhes.n_id_usuario}`);

        divInfo.append(pInfo, pAno, pMes, pDia, pTempo, pId);
        divDetalhes.append(divImagem, divInfo);
        this.area_tela_dev.append(divVoltar, divDetalhes);
        this.body.appendChild(this.area_tela_dev);

        // Evento do botão voltar
        btnVoltar.addEventListener("click", () => this.ocultarVer());
    }

    ocultarVer() {
        if (this.area_tela_dev) {
            this.area_tela_dev.classList.toggle("mostrar_ocultar");
        }
    }
}

export default Tela_Detalhes_Usuario;