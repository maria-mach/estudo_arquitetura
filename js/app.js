/* ==========================================================================
   Motor Interativo — Curso Intensivo de Arquitetura, Verilog & DE1-SoC
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'estudo_arquitetura_progress_v1';

  /* ------------------------------------------------------------------------
     Utilitários
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightVerilog(rawCode) {
    const escaped = escapeHtml(rawCode);
    // Tokeniza comentários primeiro para não colorir palavras dentro de comentários
    const lines = escaped.split('\n').map((line) => {
      const commentIdx = line.indexOf('//');
      let codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
      const commentPart = commentIdx >= 0 ? `<span class="v-com">${line.slice(commentIdx)}</span>` : '';

      // Literais Verilog (ex: 7'b100_0000, 4'hF, 25'd24_999_999)
      codePart = codePart.replace(/\b(\d+'[bBdDhHoO][0-9a-fA-FxXzZ_]+)\b/g, '<span class="v-num">$1</span>');
      // System tasks ($display, etc.)
      codePart = codePart.replace(/(\$[a-zA-Z_]\w*)/g, '<span class="v-sys">$1</span>');
      // Delays (#10)
      codePart = codePart.replace(/(#\d+)/g, '<span class="v-sys">$1</span>');
      // Palavras-chave
      codePart = codePart.replace(
        /\b(module|endmodule|always|begin|end|if|else|case|endcase|default|assign|posedge|negedge|or|parameter|localparam|for)\b/g,
        '<span class="v-kw">$1</span>'
      );
      // Tipos e direções
      codePart = codePart.replace(
        /\b(input|output|inout|wire|reg|integer|signed)\b/g,
        '<span class="v-type">$1</span>'
      );

      return codePart + commentPart;
    });
    return lines.join('\n');
  }

  function applySyntaxHighlighting(root = document) {
    root.querySelectorAll('code.language-verilog').forEach((el) => {
      if (el.dataset.highlighted) return;
      el.innerHTML = highlightVerilog(el.textContent);
      el.dataset.highlighted = '1';
    });
  }

  function bindCopyButtons(root = document) {
    root.querySelectorAll('[data-copy-target]').forEach((btn) => {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = '1';
      btn.addEventListener('click', () => {
        const block = btn.closest('.code-block');
        const codeEl = block ? block.querySelector('code') : null;
        if (!codeEl) return;
        const text = codeEl.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'Copiado!';
            setTimeout(() => { btn.textContent = 'Copiar'; }, 1400);
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          btn.textContent = 'Copiado!';
          setTimeout(() => { btn.textContent = 'Copiar'; }, 1400);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Progresso Persistido (localStorage)
     ------------------------------------------------------------------------ */
  const PROGRESS_ITEMS = ['m1', 'm2', 'm3', 'm4', 'm5', 'simulado'];

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return typeof saved === 'object' && saved !== null ? saved : {};
    } catch {
      return {};
    }
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignora se storage bloqueado
    }
  }

  function initProgress() {
    const state = loadProgress();

    function updateUI() {
      const doneCount = PROGRESS_ITEMS.filter((k) => Boolean(state[k])).length;
      const pct = Math.round((doneCount / PROGRESS_ITEMS.length) * 100);

      // Header
      const hdrText = document.getElementById('header-progress-text');
      const hdrFill = document.getElementById('header-progress-fill');
      if (hdrText) hdrText.textContent = `${pct}%`;
      if (hdrFill) hdrFill.style.width = `${pct}%`;

      // Home banner
      const bannerText = document.getElementById('home-progress-text');
      const bannerFill = document.getElementById('home-progress-fill');
      if (bannerText) {
        bannerText.textContent = `Seu progresso: ${doneCount} de ${PROGRESS_ITEMS.length} etapas concluídas (${pct}%)`;
      }
      if (bannerFill) bannerFill.style.width = `${pct}%`;

      // Cards + Sidebar + Checkboxes
      PROGRESS_ITEMS.forEach((key) => {
        const isDone = Boolean(state[key]);
        const cb = document.querySelector(`input[data-progress-key="${key}"]`);
        if (cb) cb.checked = isDone;

        const sideLink = document.querySelector(`.sidebar-link[data-progress-key="${key}"]`);
        if (sideLink) sideLink.classList.toggle('completed', isDone);

        const card = document.querySelector(`.module-overview-card[data-progress-key="${key}"]`);
        if (card) {
          card.classList.toggle('is-done', isDone);
          const statusTag = card.querySelector('.module-status-tag');
          if (statusTag) statusTag.textContent = isDone ? 'Concluído ✓' : 'Pendente';
        }
      });
    }

    document.querySelectorAll('input[data-progress-key]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state[cb.dataset.progressKey] = cb.checked;
        saveProgress(state);
        updateUI();
      });
    });

    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        PROGRESS_ITEMS.forEach((k) => { state[k] = false; });
        saveProgress(state);
        updateUI();
      });
    }

    updateUI();
  }

  /* ------------------------------------------------------------------------
     Sidebar Mobile & Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    function closeMenu() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    }

    if (toggleBtn && sidebar && overlay) {
      toggleBtn.addEventListener('click', () => {
        const open = sidebar.classList.toggle('open');
        overlay.classList.toggle('open', open);
      });
      overlay.addEventListener('click', closeMenu);
      sidebar.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });
    }

    // Scroll spy simples
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.sidebar-link'));

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((l) => {
                l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-18% 0px -70% 0px', threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     LAB 1: Calculadora Interativa de Bases e Complemento de 2 (4 ou 8 bits)
     ------------------------------------------------------------------------ */
  function initTwosComplementLab() {
    const root = document.getElementById('lab-c2');
    if (!root) return;

    let bits = 8;
    let valA = 35;
    let valB = -42;

    const inputA = document.getElementById('c2-input-a');
    const inputB = document.getElementById('c2-input-b');
    const bitsRowA = document.getElementById('c2-bits-a');
    const bitsRowB = document.getElementById('c2-bits-b');
    const metaA = document.getElementById('c2-meta-a');
    const metaB = document.getElementById('c2-meta-b');
    const rangeHint = document.getElementById('c2-range-hint');
    const sumTable = document.getElementById('c2-sum-table');
    const overflowBox = document.getElementById('c2-overflow-status');
    const stepBox = document.getElementById('c2-steps');

    function minVal() { return -(1 << (bits - 1)); }
    function maxVal() { return (1 << (bits - 1)) - 1; }
    function mask() { return (1 << bits) - 1; }

    function clamp(n) {
      if (Number.isNaN(n)) return 0;
      return Math.max(minVal(), Math.min(maxVal(), Math.trunc(n)));
    }

    function toTwosBin(n) {
      const u = n & mask();
      return u.toString(2).padStart(bits, '0');
    }

    function formatGrouped(binStr) {
      return binStr.length === 8 ? `${binStr.slice(0, 4)}_${binStr.slice(4)}` : binStr;
    }

    function toHex(n) {
      const u = n & mask();
      const digits = bits === 8 ? 2 : 1;
      return '0x' + u.toString(16).toUpperCase().padStart(digits, '0');
    }

    function fromTwosBin(binStr) {
      const u = parseInt(binStr, 2);
      const signBit = 1 << (bits - 1);
      return (u & signBit) ? u - (1 << bits) : u;
    }

    function explainNegative(label, val) {
      if (val >= 0) {
        return `${label} = +${val} (positivo, MSB=0) → direto em binário: ${formatGrouped(toTwosBin(val))}`;
      }
      if (val === minVal()) {
        return `${label} = ${val} (limite mínimo -2^${bits - 1}) → ${formatGrouped(toTwosBin(val))} (MSB=1, demais 0)`;
      }
      const pos = Math.abs(val);
      const posBin = toTwosBin(pos);
      const invBin = posBin.split('').map((b) => (b === '0' ? '1' : '0')).join('');
      const c2Bin = toTwosBin(val);
      return `${label} = ${val}: |${val}| = ${formatGrouped(posBin)} → inverte: ${formatGrouped(invBin)} → +1: ${formatGrouped(c2Bin)}`;
    }

    function renderBitButtons(container, value, onChange) {
      const bin = toTwosBin(value);
      container.innerHTML = '';
      for (let i = 0; i < bits; i++) {
        const bit = bin[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `bit-cell${bit === '1' ? ' is-one' : ''}${i === 0 ? ' is-msb' : ''}`;
        btn.title = i === 0 ? `Bit ${bits - 1} (MSB / Sinal)` : `Bit ${bits - 1 - i} (peso 2^${bits - 1 - i})`;
        btn.textContent = bit;
        btn.addEventListener('click', () => {
          const arr = bin.split('');
          arr[i] = arr[i] === '1' ? '0' : '1';
          onChange(fromTwosBin(arr.join('')));
        });
        container.appendChild(btn);
      }
    }

    function render() {
      valA = clamp(valA);
      valB = clamp(valB);

      inputA.min = minVal();
      inputA.max = maxVal();
      inputB.min = minVal();
      inputB.max = maxVal();
      inputA.value = valA;
      inputB.value = valB;

      rangeHint.textContent = `Faixa em ${bits} bits (Complemento de 2): ${minVal()} até +${maxVal()}`;

      renderBitButtons(bitsRowA, valA, (newVal) => { valA = newVal; render(); });
      renderBitButtons(bitsRowB, valB, (newVal) => { valB = newVal; render(); });

      const binA = toTwosBin(valA);
      const binB = toTwosBin(valB);

      metaA.innerHTML = `<span>Hex: <strong>${toHex(valA)}</strong></span><span>MSB = ${binA[0]} (${valA < 0 ? 'negativo' : 'positivo'})</span>`;
      metaB.innerHTML = `<span>Hex: <strong>${toHex(valB)}</strong></span><span>MSB = ${binB[0]} (${valB < 0 ? 'negativo' : 'positivo'})</span>`;

      // Soma bit a bit com carries
      const uA = valA & mask();
      const uB = valB & mask();
      const rawSum = uA + uB;
      const carryOut = (rawSum >> bits) & 1;
      const truncSum = rawSum & mask();
      const binSum = truncSum.toString(2).padStart(bits, '0');
      const signedSum = fromTwosBin(binSum);

      // Carries intermediários
      const carries = new Array(bits + 1).fill(0);
      for (let i = bits - 1; i >= 0; i--) {
        const bA = Number(binA[i]);
        const bB = Number(binB[i]);
        carries[i] = (bA + bB + carries[i + 1]) >= 2 ? 1 : 0;
      }
      const carryLine = carries.slice(0, bits).join('');

      const msbA = Number(binA[0]);
      const msbB = Number(binB[0]);
      const msbS = Number(binSum[0]);
      const overflow = (msbA === msbB) && (msbS !== msbA);

      const carryCells = carries
        .slice(0, bits)
        .map((c) => `<td class="sum-cell carry">${c}</td>`)
        .join('');
      const aCells = binA
        .split('')
        .map((b, i) => `<td class="sum-cell${i === 0 ? ' msb' : ''}">${b}</td>`)
        .join('');
      const bCells = binB
        .split('')
        .map((b, i) => `<td class="sum-cell${i === 0 ? ' msb' : ''}">${b}</td>`)
        .join('');
      const sCells = binSum
        .split('')
        .map((b, i) => `<td class="sum-cell ${i === 0 && overflow ? 'msb-err' : 'res'}">${b}</td>`)
        .join('');

      sumTable.innerHTML = `
        <div class="visual-sum-wrap" style="margin:0;">
          <table class="visual-sum-table">
            <tr>
              <td class="sum-label">Carries (vai-um)</td>
              <td class="sum-cell carry">${carryOut}</td>
              ${carryCells}
            </tr>
            <tr>
              <td class="sum-label"><strong>A = ${valA >= 0 ? '+' : ''}${valA}</strong> (${toHex(valA)})</td>
              <td></td>
              ${aCells}
            </tr>
            <tr>
              <td class="sum-label"><strong>+ B = ${valB >= 0 ? '+' : ''}${valB}</strong> (${toHex(valB)})</td>
              <td></td>
              ${bCells}
            </tr>
            <tr class="sum-divider"><td colspan="${bits + 2}"></td></tr>
            <tr>
              <td class="sum-label"><strong>Soma = ${signedSum >= 0 ? '+' : ''}${signedSum}</strong> (${toHex(signedSum)})</td>
              <td class="sum-cell discard" title="Carry-out descartado em C2">${carryOut}</td>
              ${sCells}
            </tr>
          </table>
        </div>
      `;

      if (overflow) {
        overflowBox.className = 'status-banner overflow';
        overflowBox.innerHTML = `<strong>OVERFLOW DETECTADO!</strong> A (${valA >= 0 ? 'positivo' : 'negativo'}) e B (${valB >= 0 ? 'positivo' : 'negativo'}) têm o <strong>mesmo sinal</strong>, mas a soma saiu com <strong>sinal trocado</strong> (${signedSum}). O valor real (${valA + valB}) estoura a faixa [${minVal()}, +${maxVal()}].`;
      } else {
        overflowBox.className = 'status-banner ok';
        const reason = msbA !== msbB
          ? 'Os operandos têm <strong>sinais opostos</strong> — pela regra, soma de sinais opostos NUNCA gera overflow.'
          : 'Os operandos têm o mesmo sinal e o resultado manteve esse mesmo sinal dentro da faixa.';
        overflowBox.innerHTML = `<strong>SEM OVERFLOW (Resultado Válido = ${signedSum >= 0 ? '+' : ''}${signedSum}).</strong> ${reason} ${carryOut ? 'O carry-out (1) é descartado em Complemento de 2.' : ''}`;
      }

      stepBox.innerHTML = `<div style="margin-bottom:6px;">• ${explainNegative('A', valA)}</div><div>• ${explainNegative('B', valB)}</div>`;
    }

    inputA.addEventListener('input', () => {
      if (inputA.value === '' || inputA.value === '-') return;
      valA = Number(inputA.value);
      render();
    });

    inputB.addEventListener('input', () => {
      if (inputB.value === '' || inputB.value === '-') return;
      valB = Number(inputB.value);
      render();
    });

    root.querySelectorAll('[data-c2-bits]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bits = Number(btn.dataset.c2Bits);
        root.querySelectorAll('[data-c2-bits]').forEach((b) => b.classList.toggle('active', b === btn));
        valA = clamp(valA);
        valB = clamp(valB);
        render();
      });
    });

    root.querySelectorAll('[data-c2-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [b, a, bVal] = btn.dataset.c2Preset.split(',').map(Number);
        bits = b;
        valA = a;
        valB = bVal;
        root.querySelectorAll('[data-c2-bits]').forEach((el) => {
          el.classList.toggle('active', Number(el.dataset.c2Bits) === bits);
        });
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     LAB 2: Simulador Interativo do Display HEX0[6:0] (DE1-SoC Anodo Comum)
     Ordem dos bits: bit 6 = g, 5 = f, 4 = e, 3 = d, 2 = c, 1 = b, 0 = a
     Ativo em 0: 0 = ACESO, 1 = APAGADO
     ------------------------------------------------------------------------ */
  function initHex0Simulator() {
    const root = document.getElementById('lab-hex0');
    if (!root) return;

    // Estado de cada bit [a, b, c, d, e, f, g] — padrão: dígito 0 (g=1 apagado, resto 0 aceso)
    const segNames = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
    // bits[0]=a .. bits[6]=g
    let bits = [0, 0, 0, 0, 0, 0, 1];

    const HEX_PRESETS = {
      '0': 0b1000000,
      '1': 0b1111001,
      '2': 0b0100100,
      '3': 0b0110000,
      '4': 0b0011001,
      '5': 0b0010010,
      '6': 0b0000010,
      '7': 0b1111000,
      '8': 0b0000000,
      '9': 0b0010000,
      'A': 0b0001000,
      'b': 0b0000011,
      'C': 0b1000110,
      'd': 0b0100001,
      'E': 0b0000110,
      'F': 0b0001110,
      'ALL': 0b0000000,
      'OFF': 0b1111111
    };

    const bitsGrid = document.getElementById('hex-bits-grid');
    const outBin = document.getElementById('hex-out-bin');
    const outHex = document.getElementById('hex-out-hex');
    const outVerilog = document.getElementById('hex-out-verilog');
    const presetContainer = document.getElementById('hex-presets');

    // Criar botões de preset 0..F + ALL + OFF
    if (presetContainer) {
      Object.keys(HEX_PRESETS).forEach((label) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-btn';
        btn.textContent = label === 'ALL' ? 'Acender (0)' : label === 'OFF' ? 'Apagar (1)' : label;
        btn.addEventListener('click', () => {
          const val = HEX_PRESETS[label];
          for (let i = 0; i < 7; i++) {
            bits[i] = (val >> i) & 1;
          }
          render();
        });
        presetContainer.appendChild(btn);
      });
    }

    // Bind clique nos segmentos SVG
    root.querySelectorAll('.hex-seg').forEach((seg) => {
      seg.addEventListener('click', () => {
        const idx = Number(seg.dataset.segIndex);
        bits[idx] = bits[idx] === 0 ? 1 : 0;
        render();
      });
    });

    function render() {
      // Atualiza SVG
      root.querySelectorAll('.hex-seg').forEach((seg) => {
        const idx = Number(seg.dataset.segIndex);
        // Ativo em 0: bit === 0 → aceso!
        seg.classList.toggle('lit', bits[idx] === 0);
      });

      // Atualiza botões de bit em ordem MSB..LSB: HEX0[6] (g) até HEX0[0] (a)
      bitsGrid.innerHTML = '';
      for (let i = 6; i >= 0; i--) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `hex-bit-btn${bits[i] === 0 ? ' active-low' : ''}`;
        btn.innerHTML = `<span>HEX0[${i}] (${segNames[i]})</span><strong>${bits[i]}</strong>`;
        btn.title = bits[i] === 0 ? '0 = Aceso (clique para apagar)' : '1 = Apagado (clique para acender)';
        btn.addEventListener('click', () => {
          bits[i] = bits[i] === 0 ? 1 : 0;
          render();
        });
        bitsGrid.appendChild(btn);
      }

      // Monta binário {g,f,e,d,c,b,a}
      let binStr = '';
      let numVal = 0;
      for (let i = 6; i >= 0; i--) {
        binStr += bits[i];
        numVal = (numVal << 1) | bits[i];
      }
      const grouped = `${binStr.slice(0, 3)}_${binStr.slice(3)}`;
      const hexStr = numVal.toString(16).toUpperCase().padStart(2, '0');

      outBin.textContent = `7'b${grouped}`;
      outHex.textContent = `7'h${hexStr}`;
      outVerilog.textContent = `HEX0 = 7'b${grouped}; // 7'h${hexStr}`;
    }

    render();
  }

  /* ------------------------------------------------------------------------
     LAB 3: Treinador de Caça-Erros em Verilog
     ------------------------------------------------------------------------ */
  function initBugHunter() {
    const root = document.getElementById('lab-bughunter');
    if (!root || !window.COURSE_DATA) return;

    const bugs = window.COURSE_DATA.bugHunter;
    let currentIndex = 0;
    const solvedSet = new Set();

    const navEl = document.getElementById('bug-nav');
    const scoreEl = document.getElementById('bug-score');
    const titleEl = document.getElementById('bug-title');
    const codeEl = document.getElementById('bug-code');
    const optionsEl = document.getElementById('bug-options');
    const feedbackEl = document.getElementById('bug-feedback');

    function renderNav() {
      navEl.innerHTML = '';
      bugs.forEach((b, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `bug-pill${idx === currentIndex ? ' active' : ''}${solvedSet.has(b.id) ? ' solved' : ''}`;
        pill.textContent = `#${b.id}${solvedSet.has(b.id) ? ' ✓' : ''}`;
        pill.addEventListener('click', () => {
          currentIndex = idx;
          renderBug();
        });
        navEl.appendChild(pill);
      });
      scoreEl.textContent = `Resolvidos: ${solvedSet.size} / ${bugs.length}`;
    }

    function renderBug() {
      const bug = bugs[currentIndex];
      renderNav();

      titleEl.textContent = bug.title;
      codeEl.textContent = bug.code;
      delete codeEl.dataset.highlighted;
      applySyntaxHighlighting(codeEl.parentElement);

      optionsEl.innerHTML = '';
      feedbackEl.innerHTML = '';

      bug.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = `${String.fromCharCode(65 + idx)}) ${optText}`;
        btn.addEventListener('click', () => {
          const allBtns = optionsEl.querySelectorAll('.quiz-option');
          allBtns.forEach((b) => { b.disabled = true; });

          if (idx === bug.correct) {
            btn.classList.add('correct');
            solvedSet.add(bug.id);
            renderNav();
          } else {
            btn.classList.add('wrong');
            allBtns[bug.correct].classList.add('correct');
          }

          feedbackEl.innerHTML = `
            <div class="callout ${idx === bug.correct ? 'tip' : 'warning'}">
              <div class="callout-title">${idx === bug.correct ? 'Acertou! Diagnóstico exato' : 'Atenção à pegadinha de prova'}</div>
              <p>${escapeHtml(bug.explanation)}</p>
            </div>
            <div class="code-block">
              <div class="code-header">
                <span>Código Corrigido (Sintetizável)</span>
                <button type="button" class="copy-btn" data-copy-target>Copiar</button>
              </div>
              <pre><code class="language-verilog">${escapeHtml(bug.fixedCode)}</code></pre>
            </div>
          `;
          applySyntaxHighlighting(feedbackEl);
          bindCopyButtons(feedbackEl);
        });
        optionsEl.appendChild(btn);
      });
    }

    renderBug();
  }

  /* ------------------------------------------------------------------------
     Exercícios de Fixação por Módulo
     ------------------------------------------------------------------------ */
  function initModuleExercises() {
    if (!window.COURSE_DATA) return;
    const map = window.COURSE_DATA.exercises;

    Object.keys(map).forEach((modKey) => {
      const container = document.getElementById(`exercises-${modKey}`);
      if (!container) return;

      container.innerHTML = map[modKey]
        .map(
          (ex, i) => `
          <article class="exercise-card">
            <div class="exercise-q">${ex.title}</div>
            <p>${ex.prompt}</p>
            <button type="button" class="btn btn-ghost btn-sm" data-toggle-sol="${modKey}-${i}">
              Ver resolução passo a passo
            </button>
            <div class="exercise-solution" id="sol-${modKey}-${i}">
              ${ex.solution}
            </div>
          </article>
        `
        )
        .join('');

      container.querySelectorAll('[data-toggle-sol]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sol = document.getElementById(`sol-${btn.dataset.toggleSol}`);
          if (!sol) return;
          const isOpen = sol.classList.toggle('open');
          btn.textContent = isOpen ? 'Ocultar resolução' : 'Ver resolução passo a passo';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Simulado Final Completo (7 Questões)
     ------------------------------------------------------------------------ */
  function initFinalExam() {
    const container = document.getElementById('exam-questions');
    const scoreBanner = document.getElementById('exam-score-text');
    const resetBtn = document.getElementById('exam-reset-btn');
    if (!container || !window.COURSE_DATA) return;

    const questions = window.COURSE_DATA.exam;
    const answers = {};

    function updateScore() {
      const objective = questions.filter((q) => !q.isOpenEnded);
      const answeredCount = objective.filter((q) => answers[q.num] !== undefined).length;
      const correctCount = objective.filter((q) => answers[q.num] === q.correct).length;
      if (scoreBanner) {
        scoreBanner.textContent = `Objetivas respondidas: ${answeredCount}/${objective.length} · Acertos: ${correctCount}/${objective.length} (+ 1 Questão Integradora de Código)`;
      }
    }

    function renderExam() {
      container.innerHTML = '';

      questions.forEach((q) => {
        const card = document.createElement('article');
        card.className = 'exam-q-card';

        let bodyHtml = `
          <div class="exam-q-head">
            <span class="exam-tag ${q.tagClass}">Questão ${q.num} · ${q.area}</span>
          </div>
          <h3>${q.title}</h3>
          <p>${q.prompt}</p>
        `;

        if (!q.isOpenEnded) {
          bodyHtml += `<div class="quiz-options" id="exam-opts-${q.num}"></div>`;
          bodyHtml += `<div class="exercise-solution" id="exam-sol-${q.num}">${q.solution}</div>`;
        } else {
          bodyHtml += `
            <button type="button" class="btn btn-primary btn-sm" id="exam-toggle-open-${q.num}">
              Revelar Gabarito Completo (Verilog Sintetizável)
            </button>
            <div class="exercise-solution" id="exam-sol-${q.num}">${q.solution}</div>
          `;
        }

        card.innerHTML = bodyHtml;
        container.appendChild(card);

        if (!q.isOpenEnded) {
          const optsEl = card.querySelector(`#exam-opts-${q.num}`);
          const solEl = card.querySelector(`#exam-sol-${q.num}`);

          q.options.forEach((optText, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-option';
            btn.textContent = `${String.fromCharCode(65 + idx)}) ${optText}`;
            btn.addEventListener('click', () => {
              answers[q.num] = idx;
              const all = optsEl.querySelectorAll('.quiz-option');
              all.forEach((b) => { b.disabled = true; });
              if (idx === q.correct) {
                btn.classList.add('correct');
              } else {
                btn.classList.add('wrong');
                all[q.correct].classList.add('correct');
              }
              solEl.classList.add('open');
              updateScore();
            });
            optsEl.appendChild(btn);
          });
        } else {
          const toggleBtn = card.querySelector(`#exam-toggle-open-${q.num}`);
          const solEl = card.querySelector(`#exam-sol-${q.num}`);
          toggleBtn.addEventListener('click', () => {
            const open = solEl.classList.toggle('open');
            toggleBtn.textContent = open
              ? 'Ocultar Gabarito Verilog'
              : 'Revelar Gabarito Completo (Verilog Sintetizável)';
            applySyntaxHighlighting(solEl);
            bindCopyButtons(solEl);
          });
        }
      });

      updateScore();
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.keys(answers).forEach((k) => delete answers[k]);
        renderExam();
      });
    }

    renderExam();
  }

  /* ------------------------------------------------------------------------
     Inicialização Geral
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProgress();
    initTwosComplementLab();
    initHex0Simulator();
    initBugHunter();
    initModuleExercises();
    initFinalExam();
    applySyntaxHighlighting(document);
    bindCopyButtons(document);
  });
})();
