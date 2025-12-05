"use stirct"
let traducoes;
let trad = "";

const guadra_config_idioma = (trad) => {
    localStorage.setItem("traducoes_", `${trad}`);
}

const acturalizar_idioma = () => {
    const configuracoes = JSON.parse(localStorage.getItem("configuracoes"));
    const { s_idioma_configuracao } = configuracoes;

    const end_point_traducoes = "./linguas_.json";
    fetch(end_point_traducoes)
        .then(result => result.json())
        .then(result => {
            switch (s_idioma_configuracao) {
                case "pt":
                    traducoes = result.portugues;
                    trad = JSON.stringify(traducoes);
                    guadra_config_idioma(trad);
                    break;
                case "ing":
                    traducoes = result.ingles;
                    trad = JSON.stringify(traducoes);
                    guadra_config_idioma(trad);
                    break;
                case "fr":
                    traducoes = result.frances;
                    trad = JSON.stringify(traducoes);
                    guadra_config_idioma(trad);
                    break;
                case "esp":
                    traducoes = result.espanhol;
                    trad = JSON.stringify(traducoes);
                    guadra_config_idioma(trad);
                    break;
                default:
                    console.log("Idioma Padrão");
                    break;
            }
        });
}
const mudar_textos = (tipo_) => {
    const titulo_ = document.querySelector(".titulo_");
    let btn_voltar_ = "";
    let ocultar_1 = "";
    let ocultar_2 = "";
    //Actualizar o texto e obter o novo idioma
    acturalizar_idioma();
    const configuracoes = JSON.parse(localStorage.getItem("configuracoes"));
    const { s_idioma_configuracao } = configuracoes;
    //Novo Idioma
    const _idioma_ = JSON.parse(localStorage.getItem("traducoes_"));

    if (tipo_ !== 0) {
        btn_voltar_ = document.querySelector(".btn_voltar_");
    }
    if (tipo_ === 0 || tipo_ === 3) {
        ocultar_1 = document.querySelector("#ocultar_1");
        ocultar_2 = document.querySelector("#ocultar_2");
    }

    if (s_idioma_configuracao !== "pt") {
        switch (tipo_) {
            case 0:
                const titulo_con_t = document.querySelector(".titulo_con_t");
                const titulo_pen_t = document.querySelector(".titulo_pen_t");
                const btn_add_tarefa = document.querySelector(".btn_add_tarefa");
                const btn_sobre = document.querySelector(".btn_sobre");
                const btn_frase_do_dia = document.querySelector(".btn_frase_do_dia");
                const btn_tema_idioma = document.querySelector(".btn_tema_idioma");
                const btn_armazenamento_dados = document.querySelector(".btn_armazenamento_dados");
                const btn_redefinir_informacoes = document.querySelector(".btn_redefinir_informacoes");
                const btn_filtrar_tarefas = document.querySelector(".btn_filtrar_tarefas");
                const btn_minha_informacao = document.querySelector(".btn_minha_informacao");

                const delect_pend = document.querySelector("#delect_pend");
                const delect_con = document.querySelector("#delect_con");
                const input_tarefa = document.querySelector(".input_tarefa");

                input_tarefa.setAttribute("placeholder", `${_idioma_.index.titulo_p}`);
                btn_add_tarefa.innerHTML = _idioma_.index.btn_add_tarefa;
                titulo_.innerHTML = _idioma_.index.titulo_;
                titulo_pen_t.innerHTML = _idioma_.index.tarefas_pendentes;//
                btn_minha_informacao.innerHTML = _idioma_.configuaracoes_tela.btn_minha_informacao;
                btn_filtrar_tarefas.innerHTML = _idioma_.configuaracoes_tela.btn_filtrar_tarefas;
                btn_redefinir_informacoes.innerHTML = _idioma_.configuaracoes_tela.btn_redefinir_informacoes;
                btn_armazenamento_dados.innerHTML = _idioma_.configuaracoes_tela.btn_armazenamento_dados;
                btn_tema_idioma.innerHTML = _idioma_.configuaracoes_tela.btn_tema_idioma;
                btn_frase_do_dia.innerHTML = _idioma_.configuaracoes_tela.btn_frase_do_dia;
                btn_sobre.innerHTML = _idioma_.configuaracoes_tela.btn_sobre;
                titulo_con_t.innerHTML = _idioma_.index.tarefas_concluidas;//

                ocultar_1.setAttribute("title", `${_idioma_.index.img_control}`);
                ocultar_2.setAttribute("title", `${_idioma_.index.img_control}`);
                delect_pend.setAttribute("title", `${_idioma_.index.img_delete_pen}`);
                delect_con.setAttribute("title", `${_idioma_.index.img_delete_con}`);
                break;
            case 1:
                const tela_detalhes = _idioma_.detalhes_user;
                const dados_tela_detalhes = JSON.parse(localStorage.getItem("dados_tela_detalhes"));
                console.log(tela_detalhes);
                console.log(dados_tela_detalhes);

                const imagem_do_usuario = document.querySelector("#imagem_do_usuario");
                const nome = document.querySelector(".nome");
                const email = document.querySelector(".email");
                const senha = document.querySelector(".senha");
                const titulo_con_ = document.querySelector(".titulo_con_");
                const titulo_pen = document.querySelector(".titulo_pen");
                const total_tar = document.querySelector(".total_tar");
                //Detalhes
                const info = document.querySelector(".info");
                const ano = document.querySelector(".ano");
                const mes = document.querySelector(".mes");
                const dia = document.querySelector(".dia");
                const tempo = document.querySelector(".tempo");
                const id_user = document.querySelector(".id_user");

                const meses_ = tela_detalhes.meses;
                const pos = dados_tela_detalhes.mes;

                const texto_mes = String(meses_[pos]);

                imagem_do_usuario.setAttribute("title", `${_idioma_.informacoes_do_usuario.img_titulo_user}`);
                nome.innerHTML = _idioma_.informacoes_do_usuario.nome;
                email.innerHTML = _idioma_.informacoes_do_usuario.email;
                senha.innerHTML = _idioma_.informacoes_do_usuario.senha;
                titulo_con_.innerHTML = _idioma_.informacoes_do_usuario.titulo_con;
                titulo_pen.innerHTML = _idioma_.informacoes_do_usuario.titulo_pen;
                total_tar.innerHTML = _idioma_.informacoes_do_usuario.titulo_tar;
                btn_voltar_.innerHTML = _idioma_.informacoes_do_usuario.btn_voltar_;
                titulo_.innerHTML = _idioma_.informacoes_do_usuario.titulo_;
                info.innerHTML = tela_detalhes.info;
                ano.innerHTML = `${tela_detalhes.ano}: ${dados_tela_detalhes.ano}`;
                dia.innerHTML = `${tela_detalhes.dia}: ${dados_tela_detalhes.dia}`;
                tempo.innerHTML = `${tela_detalhes.tempo}: ${dados_tela_detalhes.hora} h: ${dados_tela_detalhes.minu} min: ${dados_tela_detalhes.seg}`;
                mes.innerHTML = `${tela_detalhes.mes}: ${texto_mes}`;
                id_user.innerHTML = `${tela_detalhes.id_user}: ${dados_tela_detalhes.n_id_usuario}`;
                break;
            case 2:
                const t_t = document.querySelector(".t_t");
                const t_c = document.querySelector(".t_c");
                const t_p = document.querySelector(".t_p");
                const texto_tarefai = document.querySelector(".texto_tarefai");
                const input_tarefa_pesq = document.querySelector("#input_tarefa_pesq");

                input_tarefa_pesq.setAttribute("placeholder", `${_idioma_.filtrar.titulo_p}`)
                t_t.innerHTML = _idioma_.filtrar.t_t;
                t_c.innerHTML = _idioma_.filtrar.t_c;
                t_p.innerHTML = _idioma_.filtrar.t_p;
                texto_tarefai.innerHTML = _idioma_.filtrar.texto_tarefai;
                btn_voltar_.innerHTML = _idioma_.filtrar.btn_voltar_;
                titulo_.innerHTML = _idioma_.filtrar.titulo_;
                break;
            case 3:
                const img_user = document.querySelector("#imagem_do_usuario");
                const btn_sal = document.querySelector("#btn_salvar");
                const btn_can = document.querySelector("#btn_cancelar");
                const titulo_s = document.querySelector(".titulo_s");
                const s_red = document.querySelector(".s_red");
                const titulo_c = document.querySelector(".titulo_c");
                const user_red = document.querySelector(".user_red");
                const user_t = document.querySelector(".user_t");
                const em = document.querySelector(".email");
                const btn_v = document.querySelector("#btn_voltar_");
                const label_selec = document.querySelector("#label_selec");

                img_user.setAttribute("title", `${_idioma_.redefenir_informacoes.titulo_img}`)
                label_selec.innerHTML = _idioma_.redefenir_informacoes.titulo_sel;
                btn_v.innerHTML = _idioma_.redefenir_informacoes.btn_voltar_;
                user_red.innerHTML = _idioma_.redefenir_informacoes.user_red;//
                user_t.innerHTML = _idioma_.redefenir_informacoes.user_t;
                em.innerHTML = _idioma_.redefenir_informacoes.email;
                s_red.innerHTML = _idioma_.redefenir_informacoes.s_red;
                titulo_s.innerHTML = _idioma_.redefenir_informacoes.titulo_s;
                titulo_c.innerHTML = _idioma_.redefenir_informacoes.titulo_c;
                btn_sal.innerHTML = _idioma_.redefenir_informacoes.btn_salvar;
                btn_can.innerHTML = _idioma_.redefenir_informacoes.btn_cancelar;
                ocultar_1.setAttribute("title", `${_idioma_.redefenir_informacoes.titulo_ex}`);
                ocultar_2.setAttribute("title", `${_idioma_.redefenir_informacoes.titulo_ex}`);

                break;
            case 4:
                const titulo_b = document.querySelector(".titulo_b");
                const titulo_a = document.querySelector(".titulo_a");
                const porta = document.querySelector(".porta");
                const s_r = document.querySelector(".senha");
                const user_ = document.querySelector(".user_");
                const texto_t = document.querySelector(".texto_tarefai");
                const e = document.querySelector(".email");
                const id = document.querySelector(".id");

                user_.innerHTML = _idioma_.armazenamento.user_;
                e.innerHTML = _idioma_.armazenamento.email;
                s_r.innerHTML = _idioma_.armazenamento.senha;//
                id.innerHTML = _idioma_.armazenamento.id;//
                titulo_.innerHTML = _idioma_.armazenamento.titulo_;
                titulo_b.innerHTML = _idioma_.armazenamento.titulo_b;
                titulo_a.innerHTML = _idioma_.armazenamento.titulo_a;
                porta.innerHTML = _idioma_.armazenamento.porta;
                btn_voltar_.innerHTML = _idioma_.armazenamento.btn_voltar_;
                texto_t.innerHTML = _idioma_.filtrar.texto_tarefai;
                break;
            case 5:
                const btn_mostra_historico = document.querySelector("#btn_mostra_historico");

                btn_mostra_historico.innerHTML = _idioma_.frases.btn_mostra;
                btn_voltar_.innerHTML = _idioma_.frases.btn_voltar_;
                titulo_.innerHTML = _idioma_.frases.titulo_;
                break;
            case 6:
                /* Tema e Idioma */
                const tema_t = document.querySelector(".tema_titulo");
                const idioma_ = document.querySelector(".idioma_");
                const claro = document.querySelector(".claro");
                const escuro = document.querySelector(".escuro");
                const tarefai = document.querySelector(".tarefai");
                const btn_salvar = document.querySelector(".btn_salvar");
                const btn_cancelar = document.querySelector(".btn_cancelar");

                tema_t.innerHTML = _idioma_.tema_e_idioma.tema_titulo
                idioma_.innerHTML = _idioma_.tema_e_idioma.idioma_
                escuro.innerHTML = _idioma_.tema_e_idioma.escuro
                claro.innerHTML = _idioma_.tema_e_idioma.claro
                btn_salvar.innerHTML = _idioma_.tema_e_idioma.btn_salvar;
                btn_cancelar.innerHTML = _idioma_.tema_e_idioma.btn_cancelar;
                btn_voltar_.innerHTML = _idioma_.tema_e_idioma.btn_voltar_;
                titulo_.innerHTML = _idioma_.tema_e_idioma.titulo_;
                tarefai.innerHTML = _idioma_.tema_e_idioma.texto_tarefai;
                break;
            case 7:
                const area_info = document.querySelector(".area_info");
                const btn_detalhes_dev = document.querySelector(".btn_detalhes_dev");
                const dev_ = document.querySelector(".dev_");
                const area_info_div = document.querySelector(".area_info_div");

                area_info.innerHTML = ""

                area_info.innerHTML = _idioma_.sobre_tarefAI.texto_sobre;
                area_info.innerHTML += `<div class="frase_final">${_idioma_.sobre_tarefAI.frase_final}</div>`;
                area_info_div.innerHTML = `<div> ${_idioma_.sobre_tarefAI.info_tela_dev}</div> <div> ${_idioma_.sobre_tarefAI.info_tec} ${_idioma_.sobre_tarefAI.tec_}</div>`;
                dev_.innerHTML = _idioma_.sobre_tarefAI.dev_;
                btn_voltar_.innerHTML = _idioma_.sobre_tarefAI.btn_voltar_;
                btn_detalhes_dev.innerHTML = _idioma_.sobre_tarefAI.btn_detalhes_;
                titulo_.innerHTML = _idioma_.sobre_tarefAI.titulo_;
                break;
            case 8:
                const _btn_apoio = document.querySelector("#_btn_apoio");
                const agradecimento = document.querySelector(".agradecimento");
                const feedback = document.querySelector(".feedback");
                const doar = document.querySelector(".doar");
                const titulo = document.querySelector(".titulo");
                const mensagem = document.querySelector(".mensagem");

                _btn_apoio.innerHTML = _idioma_.apoio.btn_voltar;
                agradecimento.innerHTML = _idioma_.apoio.agradecimento;
                feedback.innerHTML = _idioma_.apoio.feedback;
                doar.innerHTML = _idioma_.apoio.doar;
                titulo.innerHTML = _idioma_.apoio.titulo;
                mensagem.innerHTML = _idioma_.apoio.mensagem;
                break;
            default:
                console.log("Idioma Padrão");
                break;
        }
    }
};

export default mudar_textos;
