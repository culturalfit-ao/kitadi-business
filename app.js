/* ============================================================
   KITADI BUSINESS — app.js
   ============================================================
   CONFIGURAÇÃO OBRIGATÓRIA ANTES DE PUBLICAR
   ------------------------------------------------------------
   whatsappNumber: número oficial de recepção de pedidos,
   em formato internacional e SÓ DÍGITOS (sem +, espaços ou
   hífenes).

   Confirmado pela empresa: o canal que recebe os pedidos é
   o 923 690 461, em formato internacional 244923690461.
   ============================================================ */
const CONFIG = {
  whatsappNumber: "244923690461",
};

/* ---------------- Passos ---------------- */
const STEPS = [
  {
    key: "article",
    type: "options",
    title: "Que artigo de ouro pretende vender?",
    required: true,
    options: ["Barras", "Anéis", "Correntes", "Moedas", "Brincos", "Outro"],
  },
  {
    key: "condition",
    type: "options",
    title: "Em que estado está o artigo?",
    required: true,
    options: ["Novo", "Usado", "Danificado"],
  },
  {
    key: "weight",
    type: "weight",
    title: "Sabe o peso aproximado do artigo?",
    required: false,
  },
  {
    key: "name",
    type: "text",
    title: "Como se chama?",
    required: true,
    placeholder: "O seu nome completo",
    autocomplete: "name",
  },
  {
    key: "phone",
    type: "tel",
    title: "Qual é o seu número de telefone?",
    required: true,
    placeholder: "Ex.: 923 000 000",
    autocomplete: "tel",
  },
  {
    key: "clientType",
    type: "options",
    title: "Está a vender como particular ou em nome de uma empresa?",
    required: true,
    options: ["Particular", "Empresa"],
  },
  {
    key: "terms",
    type: "terms",
    title: "Antes de continuar",
    required: true,
  },
];

const SUMMARY_INDEX = -1;

/* ---------------- Estado ---------------- */
let answers = {};
let currentStep = 0;
let showingSummary = false;
let editingFromSummary = false;

/* ---------------- Elementos ---------------- */
const el = {
  wizard: document.getElementById("wizard"),
  content: document.getElementById("step-content"),
  error: document.getElementById("form-error"),
  next: document.getElementById("next-button"),
  back: document.getElementById("back-button"),
  title: document.getElementById("step-title"),
  count: document.getElementById("step-count"),
  percent: document.getElementById("progress-percent"),
  fill: document.getElementById("progress-fill"),
  form: document.getElementById("lead-form"),
  year: document.getElementById("year"),
};

el.year.textContent = new Date().getFullYear();

/* ---------------- Arranque ---------------- */
function resetState() {
  answers = {};
  currentStep = 0;
  showingSummary = false;
  editingFromSummary = false;
  el.error.textContent = "";
}

function openWizard() {
  resetState();
  el.wizard.hidden = false;
  renderStep();
  el.wizard.scrollIntoView({ behavior: "smooth", block: "start" });
  focusFirstControl();
}

function closeWizard() {
  el.wizard.hidden = true;
  const trigger = document.getElementById("start-button");
  if (trigger) trigger.focus();
}

document.getElementById("start-button").addEventListener("click", openWizard);
document.getElementById("start-button-secondary").addEventListener("click", openWizard);
document.getElementById("close-wizard").addEventListener("click", closeWizard);

/* ---------------- Progresso ---------------- */
function setProgress(index) {
  const total = STEPS.length;
  const stepNumber = Math.min(index + 1, total);
  const percent = Math.round((stepNumber / total) * 100);
  el.count.textContent = `Passo ${stepNumber} de ${total}`;
  el.percent.textContent = `${percent}%`;
  el.fill.style.width = `${percent}%`;
}

/* ---------------- Render de cada passo ---------------- */
function renderStep() {
  const step = STEPS[currentStep];
  showingSummary = false;

  el.title.textContent = step.title;
  setProgress(currentStep);
  // Ao editar a partir do resumo, o Voltar é sempre um caminho de saída,
  // mesmo no primeiro passo — esconder aí prendia o utilizador sem saída.
  el.back.style.visibility =
    currentStep === 0 && !editingFromSummary ? "hidden" : "visible";
  el.next.textContent = editingFromSummary
    ? "Voltar ao resumo"
    : currentStep === STEPS.length - 1
      ? "Ver resumo"
      : "Continuar";
  el.error.textContent = "";

  if (step.type === "options") {
    el.content.innerHTML = `
      <fieldset aria-labelledby="step-title">
        <div class="option-list">
          ${step.options
            .map(
              (option) => `
            <label class="option">
              <input type="radio" name="${step.key}" value="${esc(option)}"
                ${answers[step.key] === option ? "checked" : ""}>
              <span>${esc(option)}</span>
            </label>`
            )
            .join("")}
        </div>
      </fieldset>`;
    return;
  }

  if (step.type === "weight") {
    const knownWeight =
      typeof answers.weight === "string" && /^\d+(\.\d+)?$/.test(answers.weight)
        ? answers.weight
        : "";
    // Só pré-marcar "Não sei" se o utilizador o tiver escolhido antes.
    const unknown = answers.weight === "unset";
    el.content.innerHTML = `
      <label class="field-label" for="weight-input">Gramas, se souber <span class="opcional">(opcional)</span></label>
      <div class="campo-sufixo">
        <input class="campo" id="weight-input" type="number" inputmode="decimal"
               min="0" step="0.1" placeholder="Ex.: 12,5"
               value="${esc(knownWeight)}">
        <em>g</em>
      </div>
      <label class="check-row" style="margin-top:16px">
        <input id="weight-unknown" type="checkbox" ${unknown ? "checked" : ""}>
        <span>Não sei o peso</span>
      </label>
      <p class="helper">Opcional. Serve apenas para preparar o atendimento — o peso será confirmado na avaliação.</p>`;

    const input = document.getElementById("weight-input");
    const checkbox = document.getElementById("weight-unknown");
    const sync = () => {
      input.disabled = checkbox.checked;
      if (checkbox.checked) input.value = "";
    };
    checkbox.addEventListener("change", sync);
    sync();
    return;
  }

  if (step.type === "text" || step.type === "tel") {
    const inputType = step.type === "tel" ? "tel" : "text";
    el.content.innerHTML = `
      <label class="sr-only" for="step-input">${step.title}</label>
      <input class="campo" id="step-input" type="${inputType}"
             autocomplete="${step.autocomplete || "off"}"
             placeholder="${esc(step.placeholder || "")}"
             value="${esc(answers[step.key] || "")}">`;
    return;
  }

  if (step.type === "terms") {
    el.content.innerHTML = `
      <label class="check-row">
        <input id="terms-check" type="checkbox" ${answers.terms ? "checked" : ""}>
        <span>Li e aceito os <a href="termos.html" target="_blank" rel="noopener">Termos e Condições</a>
        e a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>,
        e autorizo a KITADI BUSINESS a contactar-me sobre esta solicitação.</span>
      </label>
      <p class="helper">Os seus dados são usados apenas para responder a este pedido. Não partilhamos a informação com terceiros.</p>`;
  }
}

/* ---------------- Captura de cada passo ---------------- */
function captureStep() {
  const step = STEPS[currentStep];

  if (step.type === "options") {
    const checked = el.content.querySelector(`input[name="${step.key}"]:checked`);
    if (!checked) return "Escolha uma opção para continuar.";
    answers[step.key] = checked.value;
    return "";
  }

  if (step.type === "weight") {
    const checkbox = document.getElementById("weight-unknown");
    const input = document.getElementById("weight-input");
    if (checkbox.checked) {
      answers.weight = "unset";
    } else {
      const raw = input.value.trim().replace(",", ".");
      if (!raw) {
        answers.weight = "unset";
      } else if (Number.isNaN(Number(raw)) || Number(raw) <= 0) {
        return "Introduza um peso válido em gramas, ou marque “Não sei o peso”.";
      } else {
        answers.weight = raw;
      }
    }
    return "";
  }

  if (step.type === "text" || step.type === "tel") {
    const input = document.getElementById("step-input");
    const value = input.value.trim();
    if (!value) return "Preencha este campo para continuar.";
    if (step.type === "tel") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 7) return "Introduza um número de telefone válido.";
      if (digits.length > 15) return "O número de telefone parece demasiado longo.";
    }
    answers[step.key] = value;
    return "";
  }

  if (step.type === "terms") {
    const checked = document.getElementById("terms-check").checked;
    if (!checked) {
      delete answers.terms;
      return "É necessário aceitar os termos e autorizar o contacto para continuar.";
    }
    answers.terms = true;
    return "";
  }

  return "";
}

/* ---------------- Resumo ---------------- */
function pesoLegivel() {
  if (!answers.weight || answers.weight === "unset") return "Não informado";
  return `${String(answers.weight).replace(".", ",")} g`;
}

function renderSummary() {
  showingSummary = true;
  currentStep = STEPS.length - 1;

  el.title.textContent = "Confirme os seus dados.";
  el.count.textContent = "Resumo";
  el.percent.textContent = "100%";
  el.fill.style.width = "100%";
  el.back.style.visibility = "visible";
  el.next.textContent = "Continuar no WhatsApp";
  el.error.textContent = "";

  const linhas = [
    ["Artigo", answers.article, 0],
    ["Estado", answers.condition, 1],
    ["Peso aproximado", pesoLegivel(), 2],
    ["Nome", answers.name, 3],
    ["Telefone", answers.phone, 4],
    ["Tipo de cliente", answers.clientType, 5],
    ["Consentimento", answers.terms ? "Aceite" : "Não aceite", 6],
  ];

  el.content.innerHTML = `
    <p class="resumo-intro">Toque numa linha para corrigir essa resposta.</p>
    <dl class="resumo">
      ${linhas
        .map(
          ([rotulo, valor, index]) => `
        <div class="resumo-linha">
          <dt>${esc(rotulo)}</dt>
          <dd>
            <button class="resumo-editar" type="button" data-step="${index}"
                    aria-label="Editar ${esc(rotulo)}: ${esc(valor || "—")}">
              <span>${esc(valor || "—")}</span>
              <span class="resumo-lapis" aria-hidden="true">Editar</span>
            </button>
          </dd>
        </div>`
        )
        .join("")}
    </dl>
    <p class="helper">A avaliação e qualquer proposta dependem da verificação do artigo e confirmação pela KITADI BUSINESS.</p>`;

  el.content.querySelectorAll(".resumo-editar").forEach((botao) => {
    botao.addEventListener("click", () => {
      currentStep = Number(botao.dataset.step);
      editingFromSummary = true;
      renderStep();
      focusFirstControl();
      el.wizard.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (!CONFIG.whatsappNumber) {
    el.content.insertAdjacentHTML("beforeend", blocoSemNumero(mensagemWhatsApp()));
  }
}

function mensagemWhatsApp() {
  return [
    "Olá, KITADI BUSINESS. Pretendo vender um artigo de ouro.",
    "",
    `Tipo de artigo: ${answers.article}`,
    `Estado: ${answers.condition}`,
    `Peso aproximado: ${pesoLegivel()}`,
    `Nome: ${answers.name}`,
    `Telefone: ${answers.phone}`,
    `Tipo de cliente: ${answers.clientType}`,
    "",
    "Gostaria de saber como funciona o processo de avaliação.",
  ].join("\n");
}

function blocoSemNumero(mensagem) {
  return `
    <div class="aviso-config">
      <p><strong>Contacto WhatsApp ainda não configurado.</strong>
      Copie a mensagem abaixo e envie-a para o WhatsApp oficial
      da KITADI BUSINESS (923 690 461).</p>
      <textarea id="msg-copia" readonly aria-label="Mensagem pronta a copiar">${esc(mensagem)}</textarea>
      <button class="btn btn-ghost" id="copy-msg" type="button">Copiar mensagem</button>
    </div>`;
}

function ligarBotaoCopiar() {
  const botao = document.getElementById("copy-msg");
  if (!botao) return;
  botao.addEventListener("click", async () => {
    const texto = document.getElementById("msg-copia").value;
    try {
      await navigator.clipboard.writeText(texto);
      botao.textContent = "Copiado";
    } catch {
      const area = document.getElementById("msg-copia");
      area.select();
      document.execCommand("copy");
      botao.textContent = "Copiado";
    }
    setTimeout(() => (botao.textContent = "Copiar mensagem"), 2200);
  });
}

/* ---------------- Navegação ---------------- */
el.next.addEventListener("click", () => {
  if (showingSummary) {
    if (!CONFIG.whatsappNumber) {
      el.error.textContent =
        "O contacto WhatsApp oficial ainda não foi configurado. Use a mensagem acima para contactar a KITADI BUSINESS.";
      return;
    }
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
      mensagemWhatsApp()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  const erro = captureStep();
  if (erro) {
    el.error.textContent = erro;
    return;
  }

  if (editingFromSummary) {
    editingFromSummary = false;
    renderSummary();
    ligarBotaoCopiar();
    focusFirstControl();
    return;
  }

  if (currentStep < STEPS.length - 1) {
    currentStep += 1;
    renderStep();
    focusFirstControl();
  } else {
    editingFromSummary = false;
    renderSummary();
    ligarBotaoCopiar();
    focusFirstControl();
  }
});

el.back.addEventListener("click", () => {
  if (showingSummary) {
    showingSummary = false;
    currentStep = STEPS.length - 1;
    renderStep();
    focusFirstControl();
    return;
  }
  if (editingFromSummary) {
    editingFromSummary = false;
    renderSummary();
    ligarBotaoCopiar();
    focusFirstControl();
    return;
  }
  if (currentStep > 0) {
    currentStep -= 1;
    renderStep();
    focusFirstControl();
  }
});

/* Enter dentro do formulário avança em vez de submeter */
el.form.addEventListener("submit", (event) => {
  event.preventDefault();
  el.next.click();
});

/* ---------------- Acessibilidade: foco ---------------- */
function focusFirstControl() {
  const alvo =
    el.content.querySelector("input:not([type=hidden]):not(:disabled)") ||
    el.content.querySelector("textarea") ||
    el.content.querySelector(".resumo-editar") ||
    el.next;
  if (alvo && typeof alvo.focus === "function") {
    alvo.focus({ preventScroll: true });
  }
}

/* ---------------- Utilitário ---------------- */
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char])
  );
}
