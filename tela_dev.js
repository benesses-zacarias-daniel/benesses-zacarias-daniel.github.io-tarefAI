"use strict"

class Tela_Dev {
    //Elementos base da classe (Local de Destino, Tela de Configurações, Estilo da Tela, Local de Destino do CSS)
    static destino = null;
    static area_tela_dev = null;
    static destino_estilo = null;
    //Construtor da Classe
    constructor() {
        const estilo = `<link rel="stylesheet" href="./tela_dev.css">`;
        console.log("Tela de Dev Criada!");
        this.destino = document.body;
        this.destino_estilo = document.head;
        this.destino_estilo.innerHTML += estilo;
    }
    //Função responsável por criar as divs
    criar_divs = (cl) => {
        const div = document.createElement("div");
        div.setAttribute("class", `${cl}`);

        return div;
    }
    //Função responsável por criar os btns
    criar_btns = (inner, cl) => {
        const btn = document.createElement("button");
        btn.setAttribute("class", `${cl}`);

        btn.innerHTML = inner;

        return btn;
    }
    //Função responsável por criar os Parágrafos 
    criar_p = (inner) => {
        const p = document.createElement("p");
        p.innerHTML = inner;

        return p;
    }
    //Função responsável por Criar Imagens
    cria_imagem = (src) => {
        const img = document.createElement("img");
        img.setAttribute("src", `${src}`);

        return img;
    }
    //Função responsável por criar a tela de consigurações
    criar_tela_configuracoes = () => {
        //Tela de Configurações
        this.area_tela_dev = this.criar_divs("area_tela_dev  tela_dev_confi_user");
        // Botão Voltar
        const div_voltar_conf = this.criar_divs("");
        const btn_voltar = this.criar_btns("", "btn_voltar btn_tela_dev btn_config_ocult");
        // const p_ = this.criar_p("Ocultar"); Parágrafo que aparecia antes de eu colocar a Imagem
        // const img_ocular = this.cria_imagem("../ICONS/ocultar_p.svg")
        const img_ocular = this.cria_imagem("./ocultar_b.svg");
        img_ocular.setAttribute("id", "img_ocultar_tela_config");
        //Área Configurações
        const div_area_config = this.criar_divs("area_info_div");
        //Elementos da Tela de Dev
        //Minha Informação
        const div_1 = this.criar_divs("");
        const p_1 = this.criar_p(`<i>O projeto foi desenvolvido por <strong>Benesses Zacarias Daniel</strong>, com
            dedicação à criação de soluções tecnológicas úteis e acessíveis.
            
            Seu trabalho no TarefAI mostra o equilíbrio entre funcionalidade, design e
            experiência do usuário, trazendo simplicidade a algo essencial: <strong>a
            organização pessoal.</strong></i>`);
        //Filtrar Tarefas
        const div_2 = this.criar_divs("");
        const versao = localStorage.getItem("versao");
        const p_t = this.criar_p(`<br />
                                <strong><center> Tecnologias Utilizadas</center></strong>`)
        const p_2 = this.criar_p(`     
                                Versão:<strong> ${versao}</strong><br />
                                Ano: <strong>2025</strong><br />
                                Tecnologias usadas: <i>HTML, CSS, JavaScript, Node-Red, MySQL</i><br />`);
        const div_5 = this.criar_divs("");
        const p_5 = this.criar_p("<center><strong>CRISTÃO<strong></center>");
        btn_voltar.appendChild(img_ocular);
        div_voltar_conf.appendChild(btn_voltar);
        div_1.appendChild(p_1);
        div_2.appendChild(p_t);
        div_2.appendChild(p_2);
        div_5.appendChild(p_5);
        div_area_config.appendChild(div_1);
        div_area_config.appendChild(div_2);
        div_area_config.appendChild(div_5);
        //Área Sobre
        //Adicionar as áreas nas respectivas posições
        this.area_tela_dev.appendChild(div_voltar_conf);
        this.area_tela_dev.appendChild(div_area_config);
        //Adicionar a área na Tela 
        this.destino.appendChild(this.area_tela_dev);
        //Acção dos Elementos
        btn_voltar.addEventListener("click", (evt) => {
            this.ocultar_ver();
        });
    }

    ocultar_ver = () => {
        const tela = document.querySelector(".area_tela_dev");
        tela.classList.toggle("mostrar_ocultar");
    }
}
//Exportação da Tela de Configurações
export default Tela_Dev;