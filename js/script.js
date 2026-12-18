const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const cpf = document.querySelector("#cpf");
const email = document.querySelector("#email");
const data = document.querySelector("#data");
const curso = document.querySelector("#curso");
const turno = document.querySelector("#turno");
const aceito = document.querySelector("#aceito");
const erro = document.querySelector("#erro");
const validacaoCpf = /^(\d{3}\.?\d{3}\.?\d{3}-?\d{2})$/;

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    erro.textContent = "";

    if(nome.value.trim() === "") {
        erro.textContent = "Coloque seu nome.";

    }else if(!validacaoCpf.test(cpf.value.trim())) {
        erro.textContent = "CPF inválido.";

    } else if(!email.value.includes("@")) {
        erro.textContent = "Email inválido"
    } else if(!aceito.checked) {
        erro.textContent = "Aceite os termos."
    } else {
        erro.textContent = "Inscrição concluída."
        erro.style.color = "green"
    }
});
