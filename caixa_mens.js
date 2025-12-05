"use script"

class caixa_de_mens {

    static destino = null;
    static area_caixa = null;
    static caixa_ = null;
    static area_titulo = null;
    static estilo = ` <link rel="stylesheet" href="./caixa_mens.css"></link> `;
    static titulo = null;
    static titulo_btn = null;
    static titulo_img = null;
    static mensagem = null;
    static area_mens = null;
    static tipo = null;
    static area_rodape = null;
    static btn_ok = null;
    static btn_s = null;
    static btn_n = null;
    static fn_btn_rodape = () => { };

    static criar_divs = (cl) => {
        const div_ = document.createElement("div");
        div_.setAttribute("class", `${cl}`);

        return div_;
    }

    static criar_img = (src, cl) => {
        const img = document.createElement("img");
        img.setAttribute("class", `${cl}`);
        img.setAttribute("src", `${src}`);

        return img;
    }

    static criar_btns = (cl, inner) => {
        const btn = document.createElement("button");
        btn.setAttribute("class", `${cl}`);
        btn.innerHTML = inner;

        return btn;
    }

    static alterar_inn = (btn_s, btn_n) => {
        this.btn_s.innerHTML = `${btn_s}`;
        this.btn_n.innerHTML = `${btn_n}`;
        this.btn_s.style.width = "120px"
        this.btn_n.style.width = "120px"
    }
    static medidas_novas = (med) => {
        this.btn_s.style.width = `${med}`;
        this.btn_n.style.width = `${med}`;
    }

    static mostrar_caixa = (config) => {

        this.destino = document.body;
        this.head = document.head;
        this.head.innerHTML += this.estilo;
        this.titulo = config.titulo;
        this.mensagem = config.mens;
        this.tipo = config.tipo;
        this.fn_btn_rodape = () => { config.funcao_() };

        this.area_caixa = this.criar_divs("area_caixa_mens");
        this.caixa_ = this.criar_divs("caixa_mens area_fundo_");
        this.area_titulo = this.criar_divs("area_titulo_mens area_fundo_");
        this.titulo_btn = this.criar_btns("titulo_btn_mens", "X");
        // this.titulo_img = this.criar_img(`../ICONS/x.svg`, `img_geral`);
        this.area_mens = this.criar_divs("area_mens_mens area_fundo_");
        this.area_rodape = this.criar_divs("area_rodape_mens area_fundo_");
        const p_titulo = document.createElement("p");
        p_titulo.innerHTML = this.titulo;
        const p_mens = document.createElement("p");
        p_mens.innerHTML = this.mensagem;

        if (this.tipo === 1) {
            this.btn_ok = this.criar_btns("btn_ok btn_fundo_black", "Ok");

            this.btn_ok.addEventListener("click", (evt) => {
                this.fn_btn_rodape();
                this.remover();
            });

            this.area_rodape.appendChild(this.btn_ok)
        } else {
            this.btn_s = this.criar_btns("btn_sn btn_fundo_black", "Sim");
            this.btn_n = this.criar_btns("btn_n btn_fundo_vermelho", "Não");

            this.btn_n.addEventListener("click", (evt) => {
                this.remover();
            });
            this.btn_s.addEventListener("click", (evt) => {
                this.fn_btn_rodape();
                this.remover();
            });

            this.area_rodape.appendChild(this.btn_s);
            this.area_rodape.appendChild(this.btn_n);
        }
        if (this.titulo === "Aviso") {
            p_titulo.style.color = "#ff0000 !importante";
        } else {
            p_titulo.style.color = "rgba(0, 0, 0, 1)";
        }

        this.area_mens.appendChild(p_mens);
        // this.titulo_btn.appendChild(this.titulo_img);
        this.area_titulo.appendChild(p_titulo);
        this.area_titulo.appendChild(this.titulo_btn);
        this.caixa_.appendChild(this.area_titulo);
        this.caixa_.appendChild(this.area_mens);
        this.caixa_.appendChild(this.area_rodape);
        this.area_caixa.appendChild(this.caixa_);
        this.destino.prepend(this.area_caixa);
        this.titulo_btn.addEventListener("click", (evt) => {
            this.remover();
        })
    }

    static remover = () => {
        const area_caixa = document.querySelector(".area_caixa_mens");
        this.destino.removeChild(area_caixa);
    }
}


export default caixa_de_mens;