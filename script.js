/* ============================================================
   AgroCampo - JavaScript básico (vanilla)
   Interações leves: menu ativo, feedback de formulários,
   cadastro de insumos na tabela e busca nos registros.
   ============================================================ */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    destacarPaginaAtiva();
    configurarFormularios();
    configurarBuscas();
    atualizarResumoEstoque();
    atualizarDashboard();
    animarBarras();
  });

  /* ----------------------------------------------------------
     Menu lateral: destaca a página atual automaticamente
     ---------------------------------------------------------- */
  function destacarPaginaAtiva() {
    var paginaAtual = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav a").forEach(function (link) {
      var destino = link.getAttribute("href");
      link.classList.toggle("ativo", destino === paginaAtual);
    });
  }

  /* ----------------------------------------------------------
     Aviso flutuante (toast)
     ---------------------------------------------------------- */
  function mostrarToast(mensagem) {
    var container = document.querySelector(".toast-container");

    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = mensagem;
    container.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add("visivel");
    });

    setTimeout(function () {
      toast.classList.remove("visivel");
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 3500);
  }

  function escaparHtml(texto) {
    return String(texto).replace(/[&<>"']/g, function (caractere) {
      var mapa = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return mapa[caractere];
    });
  }

  /* ----------------------------------------------------------
     Formulários
     ---------------------------------------------------------- */
  function configurarFormularios() {
    var formEstoque = document.getElementById("form-estoque");
    var formManutencao = document.getElementById("form-manutencao");

    if (formEstoque) {
      formEstoque.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formEstoque.checkValidity()) {
          formEstoque.reportValidity();
          return;
        }

        registrarInsumo(formEstoque);
        formEstoque.reset();
      });
    }

    if (formManutencao) {
      formManutencao.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formManutencao.checkValidity()) {
          formManutencao.reportValidity();
          return;
        }

        var equipamento = formManutencao.equipamento.value;
        var tipo = formManutencao.tipo.value;
        mostrarToast("Manutenção " + tipo.toLowerCase() + " registrada para " + equipamento + ".");
        formManutencao.reset();
      });
    }
  }

  function registrarInsumo(form) {
    var tabela = document.getElementById("tabela-estoque");
    if (!tabela) {
      return;
    }

    var tbody = tabela.querySelector("tbody");
    var nome = form.insumo.value.trim();
    var categoria = form.categoria.value;
    var quantidade = Number(form.quantidade.value);
    var unidade = form.unidade.value;
    var minimo = Number(form.estoque_minimo.value);
    var fornecedor = form.fornecedor.value.trim();

    var rotulosCategoria = {
      sementes: "Sementes",
      fertilizantes: "Fertilizantes",
      defensivos: "Defensivos"
    };

    var badge = quantidade < minimo
      ? '<span class="badge badge-alerta">Estoque baixo</span>'
      : '<span class="badge badge-ok">Normal</span>';

    var linha = document.createElement("tr");
    linha.innerHTML =
      '<td class="destaque">' + escaparHtml(nome) + "</td>" +
      "<td>" + escaparHtml(rotulosCategoria[categoria] || categoria) + "</td>" +
      '<td class="numero">' + escaparHtml(quantidade) + " " + escaparHtml(unidade) + "</td>" +
      '<td class="numero">' + escaparHtml(minimo) + " " + escaparHtml(unidade) + "</td>" +
      "<td>" + escaparHtml(fornecedor) + "</td>" +
      "<td>" + badge + "</td>";

    tbody.insertBefore(linha, tbody.firstChild);
    atualizarResumoEstoque();
    mostrarToast('Insumo "' + nome + '" registrado com sucesso!');
  }

  function atualizarResumoEstoque() {
    var tabela = document.getElementById("tabela-estoque");
    if (!tabela) {
      return;
    }

    var total = tabela.querySelectorAll("tbody tr").length;
    var alertas = tabela.querySelectorAll("tbody .badge-alerta").length;

    var totalEl = document.getElementById("total-insumos");
    var alertasEl = document.getElementById("total-alertas");

    if (totalEl) {
      totalEl.textContent = total;
    }
    if (alertasEl) {
      alertasEl.textContent = alertas + (alertas === 1 ? " item" : " itens");
    }
  }

  /* ----------------------------------------------------------
     Busca ao vivo nas tabelas
     ---------------------------------------------------------- */
  function configurarBuscas() {
    document.querySelectorAll("input[data-busca]").forEach(function (input) {
      var painel = input.closest(".painel");
      var wrap = painel ? painel.querySelector(".tabela-wrap") : null;
      if (!wrap) {
        return;
      }

      var tbody = wrap.querySelector("tbody");
      if (!tbody) {
        return;
      }

      var aviso = document.createElement("p");
      aviso.className = "sem-resultado";
      aviso.textContent = "Nenhum registro encontrado.";
      aviso.hidden = true;
      wrap.appendChild(aviso);

      input.addEventListener("input", function () {
        var termo = input.value.trim().toLowerCase();
        var visiveis = 0;

        tbody.querySelectorAll("tr").forEach(function (linha) {
          var encontrou = linha.textContent.toLowerCase().indexOf(termo) !== -1;
          linha.style.display = encontrou ? "" : "none";
          if (encontrou) {
            visiveis++;
          }
        });

        aviso.hidden = visiveis !== 0;
      });
    });
  }

  /* ----------------------------------------------------------
     Dashboard: contagem de alertas e animação das barras
     ---------------------------------------------------------- */
  function atualizarDashboard() {
    var criticos = document.querySelectorAll(".alerta-item.critico").length;
    var contador = document.getElementById("total-alertas-criticos");

    if (contador) {
      contador.textContent = criticos + (criticos === 1 ? " item crítico" : " itens críticos");
    }

    document.querySelectorAll(".barra-progresso > span").forEach(function (barra) {
      var larguraFinal = barra.style.width;
      barra.style.width = "0%";

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          barra.style.width = larguraFinal;
        });
      });
    });
  }

  /* ----------------------------------------------------------
     Animação de entrada do gráfico de barras
     ---------------------------------------------------------- */
  function animarBarras() {
    document.querySelectorAll(".grafico-barra").forEach(function (barra) {
      var alturaFinal = barra.style.height;
      barra.style.height = "0%";

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          barra.style.height = alturaFinal;
        });
      });
    });
  }
})();
