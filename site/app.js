      document.addEventListener("DOMContentLoaded", function () {
        let formulario = document.getElementById("form-cadastro");

        formulario.addEventListener("submit", function (event) {
          event.preventDefault();
          let nome = document.getElementById("input-nome").value;
          alert(`Dados do '${nome}' cadastrados`);
        });
      });