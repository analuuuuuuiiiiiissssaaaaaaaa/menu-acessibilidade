document.addEventListener('DOMContentLoaded', function () {
  const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
  const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
  
  botaoDeAcessibilidade.addEventListener('click', function () {
    botaoDeAcessibilidade.classList.toggle('rotacao-botao');
    opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
  });

  // Opcional: funcionalidade para aumentar/diminuir fonte do texto de exemplo
  const aumentarFonte = document.getElementById('aumentar-fonte');
  const diminuirFonte = document.getElementById('diminuir-fonte');
  const textoExemplo = document.getElementById('texto-exemplo');

  let tamanhoFonte = 16; // valor inicial em pixels
  textoExemplo.style.fontSize = tamanhoFonte + 'px';

  aumentarFonte.addEventListener('click', () => {
    tamanhoFonte += 2;
    textoExemplo.style.fontSize = tamanhoFonte + 'px';
  });

  diminuirFonte.addEventListener('click', () => {
    if (tamanhoFonte > 8) { // limita tamanho mínimo
      tamanhoFonte -= 2;
      textoExemplo.style.fontSize = tamanhoFonte + 'px';
    }
  });
});
