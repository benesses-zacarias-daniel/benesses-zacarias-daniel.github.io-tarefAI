"use strict"

class Tela_de_Configuracoes {
    //Elementos base da classe (Local de Destino, Tela de Configurações, Estilo da Tela, Local de Destino do CSS)
    static destino = null;
    static tela_de_definicoes = null;
    static destino_estilo = null;
    //Construtor da Classe
    constructor() {
        const estilo = `<link rel="stylesheet" href="./configuracoes.css">`;
        console.log("Tela de Configurações Criada!");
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
    //Função responsável por criar os Links
    criar_links = (href) => {
        const link = document.createElement("a");
        link.setAttribute("href", `${href}`);

        return link;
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
        this.tela_de_definicoes = this.criar_divs("tela_de_definicoes tela_dev_confi_user");
        // Botão Voltar
        const div_voltar_conf = this.criar_divs("");
        const btn_voltar = this.criar_btns("", "btn_voltar btn_tela_config btn_config_ocult");
        const div_apoio = this.criar_divs("");
        //  const link_ = this.criar_links(`./apoio.html`); //Exemplo de como será o esquema de links
        const link_ = this.criar_links(`https://api.whatsapp.com/send?phone=258870006914&text=Olá`); //Exemplo de como será o esquema de links
        link_.setAttribute("target", "blank_")
        const btn_apoio = this.criar_btns("", "btn_apoio btn_tela_config");
        link_.appendChild(btn_apoio);
        div_apoio.appendChild(link_);
        // div_apoio.appendChild(btn_apoio);
        btn_apoio.innerHTML = "<i>i</i>";
        // const p_ = this.criar_p("Ocultar"); Parágrafo que aparecia antes de eu colocar a Imagem
        const img_ocular = this.cria_imagem("./ocultar_b.svg");
        img_ocular.setAttribute("id", "img_ocultar_tela_config");
        //Área Configurações
        const div_area_config = this.criar_divs("area_btn_confis");
        //Elementos da Tela de Configurações
        //Minha Informação
        const div_1 = this.criar_divs("");
        const link_1 = this.criar_links(`./informacoes_usuario.html`); //Exemplo de como será o esquema de links
        const btn_1 = this.criar_btns("Minha Informação", "btn_tela_config btn_minha_informacao");
        //Filtrar Tarefas
        const div_2 = this.criar_divs("");
        const link_2 = this.criar_links("./filtrar_tarefas.html");
        const btn_2 = this.criar_btns("Filtrar Tarefas", "btn_tela_config btn_filtrar_tarefas");
        //Pesquisar Tarefas
        const div_3 = this.criar_divs("");
        const link_3 = this.criar_links("./tema_e_idioma.html");
        const btn_3 = this.criar_btns("Tema e Idioma", "btn_tela_config btn_tema_idioma ");
        //Redefinir Informações
        const div_4 = this.criar_divs("");
        const link_4 = this.criar_links("./redefinir_informacoes.html");
        const btn_4 = this.criar_btns("Redefinir Informações", "btn_tela_config btn_redefinir_informacoes ");
        //Armazenamento De Dados
        const div_5 = this.criar_divs("");
        const link_5 = this.criar_links("./armazenamento_de_dados.html");
        const btn_5 = this.criar_btns("Armazenamento De Dados", "btn_tela_config btn_armazenamento_dados");
        //Frase
        const div_6 = this.criar_divs("");
        const link_6 = this.criar_links("./frases.html");
        const btn_6 = this.criar_btns("Frase Do Dia", "btn_tela_config btn_frase_do_dia");
        //Area Sobre
        const div_area_sobre = this.criar_divs("div_sobre");
        const link_sobre = this.criar_links("./sobre_tarefAI.html");
        const btn_sobre = this.criar_btns("", "sobre_btn btn_fundo_black btn_sobre")
        const p_sobre = this.criar_p("Sobre TarefAI");

        ///Adicionar os elementos nos seus devidos lugares / pais
        //Elementos para ocultar a Janela/Tela de COnfigurações
        //btn_voltar.appendChild(p_);
        btn_voltar.appendChild(img_ocular);
        div_voltar_conf.appendChild(btn_voltar);
        //Links e elementos que direcionam para as outras secções
        link_1.appendChild(btn_1);
        div_1.appendChild(link_1);
        link_2.appendChild(btn_2);
        div_2.appendChild(link_2);
        link_3.appendChild(btn_3);
        div_3.appendChild(link_3);
        link_4.appendChild(btn_4);
        div_4.appendChild(link_4);
        link_5.appendChild(btn_5);
        div_5.appendChild(link_5);
        link_6.appendChild(btn_6);
        div_6.appendChild(link_6);
        //Adicionar as divs nas respectivas posições
        div_area_config.appendChild(div_1);
        div_area_config.appendChild(div_2);
        div_area_config.appendChild(div_4);
        div_area_config.appendChild(div_5);
        div_area_config.appendChild(div_6);
        div_area_config.appendChild(div_3);
        div_area_config.appendChild(div_apoio);
        //Área Sobre
        link_sobre.appendChild(btn_sobre);
        btn_sobre.appendChild(p_sobre);
        div_area_sobre.appendChild(link_sobre);
        //Adicionar as áreas nas respectivas posições
        this.tela_de_definicoes.appendChild(div_voltar_conf);
        this.tela_de_definicoes.appendChild(div_area_config);
        this.tela_de_definicoes.appendChild(div_area_sobre);
        //Adicionar a área na Tela
        this.destino.appendChild(this.tela_de_definicoes);
        //Acção dos Elementos
        btn_voltar.addEventListener("click", (evt) => {
            this.ocultar_ver();
        });

        btn_1.addEventListener("click", (evt) => {
            console.log("Minha Informação");
        });

        btn_2.addEventListener("click", (evt) => {
            console.log("Filtrar Tarefas");
        });

        // btn_3.addEventListener("click", (evt) => {
        //     console.log("Pesquisar Tarefas");
        // });

        btn_4.addEventListener("click", (evt) => {
            console.log("Redefinir Informações");
        });

        btn_5.addEventListener("click", (evt) => {
            console.log("Armazenamento de Dados");
        });

        btn_sobre.addEventListener("click", (evt) => {
            console.log("Sobre TarefAI");
        });
        // btn_apoio.addEventListener("click", (evt) => {
        //     location.reload()
        // })
    }

    ocultar_ver = () => {
        const tela = document.querySelector(".tela_de_definicoes");
        tela.classList.toggle("mostrar_ocultar");
    }
}
//Exportação da Tela de Configurações
export default Tela_de_Configuracoes;