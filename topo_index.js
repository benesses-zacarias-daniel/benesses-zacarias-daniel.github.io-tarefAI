"use strict"
//Elementos base da classe (Local de Destino, Tela de Configurações, Estilo da Tela, Local de Destino do CSS)
const destino = document.querySelector(".area_tela_tarefai");
const destino_estilo = document.head;
const dados_config_usuario = JSON.parse(localStorage.getItem("configuracoes"));
const { s_tema_configuracao } = dados_config_usuario;
const estilo = `<link rel="stylesheet" href="./topo_index.css">`;
console.log("Topo Index Criado!");
destino_estilo.innerHTML += estilo;
//Função responsável por criar as divs
const criar_divs = (cl) => {
    const div = document.createElement("div");
    div.setAttribute("class", `${cl}`);

    return div;
}
//Função responsável por criar os btns
const criar_btns = (inner, cl) => {
    const btn = document.createElement("button");
    btn.setAttribute("class", `${cl}`);

    btn.innerHTML = inner;

    return btn;
}
//Função responsável por criar os Parágrafos 
const criar_p = (inner) => {
    const p = document.createElement("p");
    p.innerHTML = inner;

    return p;
}
const criar_img = (src) => {
    const img = document.createElement("img");
    img.setAttribute("src", `${src}`);

    return img;
}

const criar_topo = () => {
    //   <div class="area_topo" id="area_topo">
    //             <div class="titulo_topo">
    //                 <p class="titulo_app " id="titulo_app">
    //                     TarefAI
    //                 </p>
    //             </div>
    //             <div class="area_btn_s_d">
    //                 <button class="btn_sair" id="btn_sair">Sair</button>
    //                 <button class="btn_configuracoes" id="btn_configuracoes"><img src="../ICONS/definicoes_p.svg"
    //                         alt=""></button>
    //             </div>
    //         </div>

    const area_topo = criar_divs("area_topo");
    const titulo_topo = criar_divs("titulo_topo");
    const p_1 = criar_p("TarefAI");
    p_1.setAttribute("class", "titulo_app");
    const div_area_btn = criar_divs("area_btn_s_d");
    // const btn_sair = criar_btns("Sair", "btn_sair btn_fundo_vermelho");
    const btn_sair = criar_btns("", "btn_sair btn_ver btn_fundo_vermelho");
    const btn_configuracoes = criar_btns("", "btn_configuracoes btn_config_ocult");
    const img_logo = criar_img("./logo_b_.png");
    const img_difinicoes = criar_img("./definicoes_p.svg");
    const img_sair = criar_img("./deslogar_b.svg");
    img_logo.setAttribute("class", "logo_")
    if (s_tema_configuracao === "escuro") {
        img_difinicoes.setAttribute("src", "./definicoes_b.svg");
        img_logo.setAttribute("src", "./logo_p_.jpg");
        // img_sair.setAttribute("src", "../ICONS/deslogar_.svg");
    }
    //Adicionar Os Elementos do Topo
    div_area_btn.appendChild(btn_sair);
    btn_sair.appendChild(img_sair);
    div_area_btn.appendChild(btn_configuracoes);
    btn_configuracoes.appendChild(img_difinicoes);
    titulo_topo.appendChild(img_logo);
    titulo_topo.appendChild(p_1);
    area_topo.appendChild(titulo_topo);
    area_topo.appendChild(div_area_btn);
    //Adicionar os Elementos do Topo Na Área de Destino
    destino.prepend(area_topo);
}

criar_topo();