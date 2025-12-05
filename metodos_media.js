//Control Media 
const exibir_ = (evt, page) => {
    /**
     * console.log(evt.target.parentNode.children[0].innerHTML);
    **/
    const texto_ver = evt.target.parentNode.children[0].getAttribute("class");
    const texto_ver1 = evt.target.parentNode.parentNode.id;


    let pen_tarefas = document.querySelector("#pen_tarefas");
    let con_tarefas = document.querySelector("#con_tarefas");
    let senha_redif = document.querySelector("#senha_redif");
    let usuario_redif = document.querySelector("#usuario_redif");
    let dev_sobre = document.querySelector("#dev_sobre");
    let tarefai_sob = document.querySelector("#tarefai_sob");

    if (page === 0) {
        if (texto_ver === "titulo_pen_t") {
            pen_tarefas.classList.add("control_media");
            con_tarefas.classList.remove("control_media");
        } else if (texto_ver === "titulo_con_t") {
            pen_tarefas.classList.remove("control_media");
            con_tarefas.classList.add("control_media");
        }
    } else if (page === 1) {
        if (texto_ver1 == "usuario_redif") {
            senha_redif.classList.remove("control_media");
            usuario_redif.classList.add("control_media");
        } else if (texto_ver1 === "senha_redif") {
            usuario_redif.classList.remove("control_media");
            senha_redif.classList.add("control_media");
        }
    } else if (page === 2) {
        if (texto_ver1 == "tarefai_sob") {
            tarefai_sob.classList.add("control_media");
            dev_sobre.classList.remove("control_media");
        } else if (texto_ver1 === "dev_sobre") {
            tarefai_sob.classList.remove("control_media");
            dev_sobre.classList.add("control_media");
        }
    }
}

export default exibir_;