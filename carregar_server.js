"use strict"
//Carregamento do Arquivo do Servidor (Contem o Servidor e a Versão do App)
const config_serv = "./servidor.txt";
fetch(config_serv)
    .then(serv => serv.json())
    .then(serv => {
        //Processo de Adicionar o Servidor e a Versão no Armazenamento local do Navegador 
        localStorage.setItem("servidor", `${serv.servidor}`);
        localStorage.setItem("versao", `${serv.versao}`);
        console.log(localStorage.getItem("servidor"))
        console.log(localStorage.getItem("versao"))
    });