
//Variavel que pega o elemento com id formContato (Formulario)
const form = document.getElementById("formContato");

//variavel que pega o elemento com id mensagemSucesso (p)
const mensagemSucesso = document.getElementById("mensagemSucesso");

//Quando o formulário (form) for enviado (evento submit), execute esta função.
form.addEventListener("submit", function (e) {
  
  // Impede o comportamento padrão do formulário (recarregar a página).
  e.preventDefault();

  // Exibe a mensagem de sucesso removendo a classe "oculto".
  mensagemSucesso.classList.remove("oculto");

  // Reseta o formulário para limpar os campos.
  form.reset();

});
