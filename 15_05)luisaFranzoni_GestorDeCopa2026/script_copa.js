
function calcularPorcentagem(total, coladas) {
  var porcentagem = (coladas / total) * 100;
  return Math.min(parseFloat(porcentagem.toFixed(1)), 100);
}

// ── MINI-FÁBRICA 2 ──────────────────────────────────────────
// Retorna quantas figurinhas ainda faltam para completar o álbum
function calcularFaltantes(total, coladas) {
  var faltantes = total - coladas;
  return faltantes < 0 ? 0 : faltantes;
}

// ── MINI-FÁBRICA 3 ──────────────────────────────────────────
// Caixa Preta: recebe a porcentagem e retorna uma frase motivacional
function gerarStatusMensagem(porcentagem) {
  if (porcentagem < 50) {
    return "🏃 O álbum está no início, bora trocar!";
  } else if (porcentagem < 100) {
    return "🔥 Falta pouco! Mais da metade já foi!";
  } else {
    return "🏆 ÁLBUM COMPLETO! Você é um mestre colecionador!";
  }
}

// ── MINI-FÁBRICA EXTRA ──────────────────────────────────────
// Desafio Extra: calcula o custo mínimo estimado para completar o álbum.
// Cada pacote tem 5 figurinhas e custa R$5,00.
function calcularCustoEstimado(faltantes) {
  var pacotesNecessarios = Math.ceil(faltantes / 5);
  var custo = pacotesNecessarios * 5;
  return { custo: custo, pacotes: pacotesNecessarios };
}

// ── FUNÇÃO PRINCIPAL ─────────────────────────────────────────
// Disparada pelo botão. Lê os inputs, invoca as mini-fábricas
// e exibe os resultados na tela.
function atualizarPainel() {
  // Leitura e conversão dos inputs para número
  var total    = Number(document.getElementById('totalFigurinhas').value);
  var coladas  = Number(document.getElementById('figurinhasColadas').value);
  var repetidas = Number(document.getElementById('figurinhasRepetidas').value);

  // ── Validações básicas ──
  if (!total || total <= 0) {
    alert('Por favor, informe o total de figurinhas do álbum!');
    return;
  }
  if (isNaN(coladas) || coladas < 0) {
    alert('Por favor, informe quantas figurinhas você já colou!');
    return;
  }
  if (coladas > total) {
    alert('As figurinhas coladas não podem ser mais que o total do álbum!');
    return;
  }

  // ── Invocação das mini-fábricas ──
  var porcentagem = calcularPorcentagem(total, coladas);
  var faltantes   = calcularFaltantes(total, coladas);
  var mensagem    = gerarStatusMensagem(porcentagem);
  var custoInfo   = calcularCustoEstimado(faltantes);

  // ── Exibição dos resultados ──
  document.getElementById('pctLabel').textContent = porcentagem + '%';
  document.getElementById('progressBar').style.width = porcentagem + '%';

  document.getElementById('resColadas').textContent   = coladas;
  document.getElementById('resFaltantes').textContent = faltantes;
  document.getElementById('resRepetidas').textContent = repetidas;
  document.getElementById('resPacotes').textContent   = custoInfo.pacotes;

  // Custo formatado em BRL
  var custoFormatado = custoInfo.custo.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
  document.getElementById('resCusto').textContent = custoFormatado;

  // Status com classe visual correta
  var statusEl = document.getElementById('statusMsg');
  statusEl.textContent = mensagem;
  statusEl.className = 'status-msg'; // reset
  if (porcentagem < 50) {
    statusEl.classList.add('inicio');
  } else if (porcentagem < 100) {
    statusEl.classList.add('meio');
  } else {
    statusEl.classList.add('completo');
  }

  // Mostrar painel com animação
  var painel = document.getElementById('painel');
  painel.classList.remove('visible');
  // pequeno delay para reativar a animação
  setTimeout(function () {
    painel.classList.add('visible');
  }, 10);

  // Scroll suave até o painel
  painel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── RESET ────────────────────────────────────────────────────
// Limpa todos os campos e esconde o painel de resultados
function resetarFormulario() {
  document.getElementById('totalFigurinhas').value   = '';
  document.getElementById('figurinhasColadas').value  = '';
  document.getElementById('figurinhasRepetidas').value = '';

  var painel = document.getElementById('painel');
  painel.classList.remove('visible');

  // Reset da barra de progresso
  document.getElementById('progressBar').style.width = '0%';
  document.getElementById('pctLabel').textContent = '0%';

  // Foco no primeiro campo
  document.getElementById('totalFigurinhas').focus();
}