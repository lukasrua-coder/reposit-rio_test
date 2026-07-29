document.addEventListener("DOMContentLoaded", () => {
  // Seleciona todos os botões de curtir
  const botoesCurtir = document.querySelectorAll(".btn-curtir");

  botoesCurtir.forEach((botao) => {
    botao.addEventListener("click", () => {
      // Encontra o elemento com a contagem dentro do botão
      const contadorLikes = botao.querySelector(".likes");
      
      // Converte o texto atual para número e adiciona +1
      let quantidadeLikes = parseInt(contadorLikes.textContent);
      quantidadeLikes++;

      // Atualiza o texto na tela
      contadorLikes.textContent = quantidadeLikes;

      // Adiciona um pequeno efeito visual temporário
      botao.style.transform = "scale(1.1)";
      setTimeout(() => {
        botao.style.transform = "scale(1)";
      }, 150);
    });
  });
});