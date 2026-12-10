/* ==========================================================================
   Dados Didáticos: Exercícios por Módulo, Caça-Erros Verilog e Simulado Final
   ========================================================================== */

window.COURSE_DATA = {
  exercises: {
    m1: [
      {
        title: "Ex 1.1 — Conversão Binário ↔ Hexadecimal e Decimal",
        prompt: "Converta <code>1011_1101₂</code> (sem sinal) para hexadecimal e decimal. Depois converta <code>0x4F</code> para binário de 8 bits.",
        solution: `
<div class="math-box">
<strong>1) 1011_1101₂ → Hexadecimal (grupos de 4 bits):</strong>
• 1011₂ = 8 + 0 + 2 + 1 = 11 = <span class="hl-amber">B</span>
• 1101₂ = 8 + 4 + 0 + 1 = 13 = <span class="hl-amber">D</span>
→ Resultado: <span class="hl-green">0xBD</span>

<strong>2) 1011_1101₂ → Decimal (pesos 2ⁿ):</strong>
128 + 32 + 16 + 8 + 4 + 1 = <span class="hl-green">189</span>
(Conferindo pelo hex: 11 × 16 + 13 = 176 + 13 = 189 ✓)

<strong>3) 0x4F → Binário (8 bits):</strong>
• 4 = 0100₂   |   F (15) = 1111₂
→ Resultado: <span class="hl-green">0100_1111₂</span>
</div>`
      },
      {
        title: "Ex 1.2 — Subtração em Complemento de 2 e Overflow (8 bits)",
        prompt: "Calcule <code>-80 + (-60)</code> em 8 bits (Complemento de 2). Houve <em>overflow</em>? Justifique pela regra dos sinais.",
        solution: `
<div class="math-box">
Faixa de 8 bits com sinal: <span class="hl-cyan">-128 a +127</span>.
(Só pela faixa já sabemos que -140 não cabe → haverá overflow!)

• +80 = 0101_0000  →  inverte: 1010_1111  →  +1: <span class="hl-amber">1011_0000</span> (-80)
• +60 = 0011_1100  →  inverte: 1100_0011  →  +1: <span class="hl-amber">1100_0100</span> (-60)

Soma binária:
    1011_0000  (-80, MSB = 1)
  + 1100_0100  (-60, MSB = 1)
  -----------
  1 0111_0100  → descarta carry-out (1) → <span class="hl-red">0111_0100</span> (+116, MSB = 0)

<strong>Diagnóstico:</strong> Dois números <strong>negativos</strong> (MSB=1) produziram resultado <strong>positivo</strong> (MSB=0).
→ <span class="hl-red">HOUVE OVERFLOW!</span> O resultado em 8 bits (+116) é inválido.
</div>`
      },
      {
        title: "Ex 1.3 — Codificação IEEE 754 (32 bits)",
        prompt: "Represente o número <code>+6,75</code> no padrão IEEE 754 precisão simples (32 bits), em binário e hexadecimal.",
        solution: `
<div class="math-box">
1) <strong>Sinal (S):</strong> positivo → <span class="hl-cyan">S = 0</span>
2) <strong>Binário:</strong> 6 = 110₂ e 0,75 = 0,5 + 0,25 = 0,11₂ → <span class="hl-amber">110,11₂</span>
3) <strong>Normalização:</strong> 110,11₂ = 1,1011₂ × 2<span class="hl-amber">²</span> (expoente real = 2)
4) <strong>Expoente (E):</strong> 2 + 127 = 129 = <span class="hl-amber">1000_0001₂</span>
5) <strong>Mantissa (M, 23 bits após "1,"):</strong> 10110000000000000000000

Juntando [S | E | M]:
0 | 10000001 | 10110000000000000000000

Agrupando de 4 em 4 bits para Hex:
0100 0000 1101 1000 0000 0000 0000 0000
  4    0    D    8    0    0    0    0
→ Resultado: <span class="hl-green">0x40D80000</span>
</div>`
      }
    ],

    m2: [
      {
        title: "Ex 2.1 — Cálculo de Capacidade de Memória pelo Barramento",
        prompt: "Um microprocessador possui barramento de endereços de <code>20 bits</code> e barramento de dados de <code>16 bits</code> (endereçável por palavra de 16 bits). Qual é a capacidade máxima de memória em <strong>MB</strong>?",
        solution: `
<div class="math-box">
• Número de endereços = 2²⁰ = 1.048.576 posições = <span class="hl-cyan">1 M posições</span>
• Tamanho de cada posição = 16 bits = <span class="hl-amber">2 bytes</span>
• Capacidade total = 1 M × 2 bytes = <span class="hl-green">2 MB</span>

(Atenção na prova: sempre verifique se cada endereço guarda 1 byte ou uma palavra de N bytes!)
</div>`
      },
      {
        title: "Ex 2.2 — Rastreamento do Ciclo FDE",
        prompt: "Explique a função exata de <code>PC</code>, <code>MAR</code>, <code>MBR/MDR</code> e <code>IR</code> durante a fase de <strong>Fetch</strong> (Busca).",
        solution: `
<div class="math-box">
1. <span class="hl-cyan">MAR ← PC</span>       : PC entrega o endereço da próxima instrução ao MAR (que vai ao barramento de endereços).
2. <span class="hl-cyan">MBR ← Mem[MAR]</span> : A memória lê a instrução e devolve pelo barramento de dados até o MBR/MDR.
3. <span class="hl-amber">PC  ← PC + 1</span>   : PC é incrementado para apontar à próxima instrução (ou +4 em arquiteturas de 32 bits byte-addressable).
4. <span class="hl-green">IR  ← MBR</span>      : A instrução buscada é copiada para o IR (Instruction Register) para a UC decodificar.
</div>`
      },
      {
        title: "Ex 2.3 — Pegadinha de Pipeline e Localidade",
        prompt: "Um pipeline de 5 estágios (cada estágio leva 2 ns) executa um programa. Ele reduz o tempo de execução de <em>uma única instrução isolada</em>? E qual princípio explica o bom desempenho da Cache ao percorrer um vetor <code>v[0..999]</code>?",
        solution: `
<div class="math-box">
<strong>1) Pipeline:</strong> <span class="hl-red">NÃO</span> reduz a latência de uma instrução isolada (ela continua levando 5 × 2 ns = 10 ns — na prática até um pouco mais por causa dos registradores entre estágios). O que o pipeline aumenta é o <span class="hl-green">throughput (vazão)</span>: após encher, termina 1 instrução a cada 2 ns (5× mais instruções por segundo).

<strong>2) Vetor v[0..999]:</strong> <span class="hl-cyan">Localidade Espacial</span> — como os elementos do vetor estão em endereços contíguos na RAM, quando a cache traz um bloco (linha de cache), vários vizinhos já vêm juntos. (Já a variável do contador <code>i</code> do loop aproveita a <span class="hl-amber">Localidade Temporal</span>.)
</div>`
      }
    ],

    m3: [
      {
        title: "Ex 3.1 — De Morgan na Prática",
        prompt: "Aplique as leis de De Morgan para simplificar <code>F = ~(A & ~B)</code> e verifique quando <code>F = 0</code>.",
        solution: `
<div class="math-box">
F = ~(A · ~B)
Pela 1ª Lei de De Morgan (~(X · Y) = ~X + ~Y):
F = ~A + ~(~B)
<span class="hl-green">F = ~A + B</span>  (em Verilog: <code>assign F = ~A | B;</code>)

<strong>Quando F = 0?</strong>
Uma porta OR só dá 0 quando TODAS as entradas são 0:
~A = 0 → <span class="hl-amber">A = 1</span>  e  <span class="hl-amber">B = 0</span>.
</div>`
      },
      {
        title: "Ex 3.2 — Preenchimento de uma LUT-3",
        prompt: "Qual é o tamanho (em bits) de uma LUT de 3 entradas e qual vetor de 8 bits (da linha <code>000</code> até <code>111</code>) deve ser gravado na SRAM dela para implementar <code>Y = (A & B) ^ C</code>?",
        solution: `
<div class="math-box">
Tamanho da LUT-3 = 2³ = <span class="hl-cyan">8 bits</span> (8 linhas de 1 bit).

A B C | A&B | Y = (A&B) ^ C
0 0 0 |  0  | <span class="hl-amber">0</span>
0 0 1 |  0  | <span class="hl-green">1</span>
0 1 0 |  0  | <span class="hl-amber">0</span>
0 1 1 |  0  | <span class="hl-green">1</span>
1 0 0 |  0  | <span class="hl-amber">0</span>
1 0 1 |  0  | <span class="hl-green">1</span>
1 1 0 |  1  | <span class="hl-green">1</span>
1 1 1 |  1  | <span class="hl-amber">0</span>

Conteúdo gravado na LUT (de 000 a 111): <span class="hl-green">0, 1, 0, 1, 0, 1, 1, 0</span>.
</div>`
      },
      {
        title: "Ex 3.3 — CPLD vs. FPGA (Cyclone V)",
        prompt: "Por que o FPGA Cyclone V da placa DE1-SoC perde a configuração quando você desliga a energia, e como ele é reconfigurado automaticamente em projetos definitivos?",
        solution: `
<div class="math-box">
• O Cyclone V usa tecnologia <span class="hl-amber">SRAM</span> para armazenar os bits das LUTs e da Switch Matrix.
• Como SRAM é <span class="hl-red">volátil</span>, ao cortar a alimentação o circuito some.
• No laboratório gravamos direto na SRAM via JTAG (arquivo <code>.sof</code>). Em uso definitivo, gravamos o bitstream numa memória <span class="hl-green">Flash externa</span> (EPCS/EPCQ na placa, arquivo <code>.jic</code>), que recarrega o FPGA automaticamente a cada boot.
</div>`
      }
    ],

    m4: [
      {
        title: "Ex 4.1 — Operadores Bitwise, Reduction e Concatenação",
        prompt: "Dado <code>A = 4'b1010</code> e <code>B = 4'b1100</code>, qual o resultado de: (a) <code>A & B</code>, (b) <code>&A</code>, (c) <code>|A</code>, (d) <code>^A</code>, (e) <code>{A[1:0], 2'b11}</code>?",
        solution: `
<div class="math-box">
(a) <code>A & B</code>  (bitwise AND):  1010 & 1100 = <span class="hl-green">4'b1000</span>
(b) <code>&A</code>     (reduction AND): 1 & 0 & 1 & 0 = <span class="hl-amber">1'b0</span> (só dá 1 se TODOS os bits forem 1)
(c) <code>|A</code>     (reduction OR):  1 | 0 | 1 | 0 = <span class="hl-green">1'b1</span> (dá 1 se PELO MENOS UM bit for 1)
(d) <code>^A</code>     (reduction XOR): 1 ^ 0 ^ 1 ^ 0 = <span class="hl-amber">1'b0</span> (paridade par: número par de 1s → 0)
(e) <code>{A[1:0], 2'b11}</code>: A[1:0] é 2'b10 → concatena com 11 = <span class="hl-green">4'b1011</span>
</div>`
      },
      {
        title: "Ex 4.2 — Bloqueante (=) vs. Não-Bloqueante (<=)",
        prompt: "Num bloco <code>always @(posedge clk)</code>, inicialmente <code>q1 = 1</code>, <code>q2 = 0</code> e <code>d = 0</code>. O que acontece com <code>q1</code> e <code>q2</code> após 1 borda de subida se usarmos <code>q1 = d; q2 = q1;</code> em vez de <code>q1 <= d; q2 <= q1;</code>?",
        solution: `
<div class="math-box">
• Com <strong>bloqueante (<code>=</code>)</strong> — ERRADO para sequencial:
  1º executa <code>q1 = d</code> → <code>q1</code> vira <code>0</code> imediatamente.
  2º executa <code>q2 = q1</code> → lê o NOVO <code>q1</code> (0) → <code>q2</code> vira <code>0</code>.
  <span class="hl-red">Colapsou os dois Flip-Flops em um só!</span>

• Com <strong>não-bloqueante (<code><=</code>)</strong> — CORRETO:
  Avalia todos os lados direitos antes: <code>d = 0</code> e <code>q1 = 1</code>.
  Na borda, atualiza em paralelo: <span class="hl-green">q1 ← 0</span> e <span class="hl-green">q2 ← 1</span> (Shift-Register real!).
</div>`
      },
      {
        title: "Ex 4.3 — FSM Moore vs. Mealy",
        prompt: "Em uma máquina de estados (FSM), qual a diferença estrutural no bloco de saída entre <strong>Moore</strong> e <strong>Mealy</strong>?",
        solution: `
<div class="math-box">
• <strong>Moore:</strong> saída depende <span class="hl-green">apenas do estado atual</span> (<code>case (estado)</code>). Mais segura contra ruídos/glitches, mas reage à entrada só no próximo ciclo de clock.
• <strong>Mealy:</strong> saída depende do <span class="hl-amber">estado atual E das entradas</span> (<code>case (estado)</code> com <code>if (entrada)</code> dentro). Reage no mesmo ciclo (mais rápida e costuma usar menos estados), mas variações na entrada podem gerar <em>glitches</em> imediatos na saída.
</div>`
      }
    ],

    m5: [
      {
        title: "Ex 5.1 — Cálculo do Divisor de Frequência na DE1-SoC",
        prompt: "A placa DE1-SoC tem <code>CLOCK_50</code> de 50 MHz. Você quer piscar <code>LEDR[0]</code> a <strong>2 Hz</strong> (período total = 0,5 s → inverte o LED a cada <strong>0,25 s</strong>). Até quanto o contador deve contar (começando em 0) e quantos bits ele precisa?",
        solution: `
<div class="math-box">
• Ciclos em 0,25 s = 50.000.000 × 0,25 = <span class="hl-cyan">12.500.000 ciclos</span>
• Começando em 0, conta de <code>0</code> até <span class="hl-green">12.499.999</span> (<code>12_499_999</code>).
• Largura em bits: 2²³ = 8.388.608 (não cabe) | 2²⁴ = 16.777.216 (cabe!)
→ Precisa de <span class="hl-amber">24 bits</span>: <code>reg [23:0] cnt;</code>
</div>`
      },
      {
        title: "Ex 5.2 — Pegadinha de KEY[0] e HEX0[6:0]",
        prompt: "Na DE1-SoC, você quer que o dígito <code>3</code> apareça em <code>HEX0</code> enquanto <code>KEY[0]</code> estiver <strong>pressionado</strong>, e o display fique <strong>apagado</strong> quando solto. Escreva o <code>assign</code> correto.",
        solution: `
<div class="math-box">
1) <code>KEY[0]</code> é <strong>ativo em 0</strong>: pressionado = <code>1'b0</code> (<code>!KEY[0]</code> é verdadeiro).
2) Dígito <strong>3</strong> acende segmentos <code>a, b, c, d, g</code> (bits = 0) e apaga <code>e, f</code> (bits = 1).
   Ordem <code>{g, f, e, d, c, b, a}</code> = <span class="hl-green">7'b011_0000</span> (<code>7'h30</code>).
3) Display totalmente apagado = <span class="hl-amber">7'b111_1111</span> (<code>7'h7F</code>).

<strong>Verilog:</strong>
<code>assign HEX0 = (!KEY[0]) ? 7'b011_0000 : 7'b111_1111;</code>
</div>`
      },
      {
        title: "Ex 5.3 — Por que Sincronizar e Fazer Debouncing em KEY?",
        prompt: "O que acontece se você ligar <code>KEY[1]</code> direto no clock ou num contador sem <em>debouncing</em> e sem sincronizador de 2 Flip-Flops?",
        solution: `
<div class="math-box">
1) <strong>Bouncing (repique mecânico):</strong> ao apertar o botão uma vez, o contato metálico vibra por 5–20 ms, gerando dezenas de bordas — o contador pula de 0 para 17 num único aperto! Solução: filtro temporizador (debouncer).
2) <strong>Metaestabilidade:</strong> como o aperto é assíncrono em relação ao <code>CLOCK_50</code>, pode violar <em>setup/hold time</em> do Flip-Flop. Solução: <span class="hl-green">sincronizador de 2 Flip-Flops</span> em cascata no domínio de <code>CLOCK_50</code>.
</div>`
      }
    ]
  },

  bugHunter: [
    {
      id: 1,
      title: "Bug #1 — Latch Invisível",
      code: `always @(*) begin
  if (sel == 1'b1)
    y = a;
end`,
      options: [
        "Faltou usar <= (não-bloqueante) no bloco combinacional.",
        "Faltou o ramo 'else': quando sel == 0, 'y' mantém o valor antigo e o sintetizador cria um LATCH indesejado.",
        "A variável 'y' deveria ser declarada como wire.",
        "Não se pode usar == dentro de always @(*)."
      ],
      correct: 1,
      explanation: "Em blocos combinacionais (always @(*)), TODA saída precisa receber um valor em TODOS os caminhos possíveis. Sem 'else' (ou atribuição default antes do if), o hardware precisa 'lembrar' o valor anterior de y → infere um Latch!",
      fixedCode: `always @(*) begin
  if (sel == 1'b1)
    y = a;
  else
    y = 1'b0; // cobre todos os caminhos → 100% combinacional
end`
    },
    {
      id: 2,
      title: "Bug #2 — Shift-Register Colapsado",
      code: `always @(posedge clk) begin
  q1 = d_in;
  q2 = q1;
  q3 = q2;
end`,
      options: [
        "Uso de atribuição bloqueante (=) em bloco sequencial: q1, q2 e q3 recebem d_in no mesmo ciclo, virando 1 só estágio.",
        "Faltou a lista de sensibilidade always @(*).",
        "q1, q2 e q3 não podem ser alterados no mesmo always.",
        "posedge clk não é sintetizável no Quartus."
      ],
      correct: 0,
      explanation: "Em always @(posedge clk) devemos SEMPRE usar atribuição não-bloqueante (<=). Com (=), a execução é imediata linha a linha e q3 acaba recebendo o novo d_in na primeira borda, destruindo o registrador de deslocamento.",
      fixedCode: `always @(posedge clk) begin
  q1 <= d_in;
  q2 <= q1;
  q3 <= q2; // atualização simultânea na borda do clock
end`
    },
    {
      id: 3,
      title: "Bug #3 — wire dentro de always",
      code: `module porta_and (
  input  wire a, b,
  output wire y
);
  always @(*) begin
    y = a & b;
  end
endmodule`,
      options: [
        "O operador & deveria ser &&.",
        "A saída 'y' está declarada como wire, mas qualquer sinal atribuído dentro de always precisa ser do tipo reg.",
        "Faltou posedge a na lista de sensibilidade.",
        "Módulos combinacionais não podem ter bloco always."
      ],
      correct: 1,
      explanation: "Regra clássica de sintaxe Verilog: lado esquerdo dentro de always DEVE ser reg (mesmo quando gera circuito puramente combinacional!). Se quiser manter output wire, use assign y = a & b;.",
      fixedCode: `module porta_and (
  input  wire a, b,
  output reg  y // reg em always @(*) gera porta lógica, NÃO Flip-Flop!
);
  always @(*) begin
    y = a & b;
  end
endmodule`
    },
    {
      id: 4,
      title: "Bug #4 — Pegadinha do KEY[0] na DE1-SoC",
      code: `// Quer zerar o contador quando o usuário APERTAR KEY[0]
always @(posedge CLOCK_50 or posedge KEY[0]) begin
  if (KEY[0])
    cnt <= 4'd0;
  else
    cnt <= cnt + 4'd1;
end`,
      options: [
        "CLOCK_50 deve usar negedge na DE1-SoC.",
        "KEY[0] na DE1-SoC é ATIVO EM 0 (solto = 1, pressionado = 0). Esse código deixa o contador travado em zero enquanto o botão está solto!",
        "cnt <= cnt + 4'd1 causa erro de síntese.",
        "Não é permitido usar reset assíncrono em FPGA."
      ],
      correct: 1,
      explanation: "Pegadinha campeã da DE1-SoC! Os botões KEY[3:0] têm pull-up: soltos valem 1, apertados valem 0. O reset assíncrono ativo em 0 exige 'negedge KEY[0]' e 'if (!KEY[0])'.",
      fixedCode: `always @(posedge CLOCK_50 or negedge KEY[0]) begin
  if (!KEY[0])
    cnt <= 4'd0; // zera quando KEY[0] for pressionado (nível 0)
  else
    cnt <= cnt + 4'd1;
end`
    },
    {
      id: 5,
      title: "Bug #5 — HEX0 Invertido na DE1-SoC",
      code: `// Tentativa de mostrar o dígito "0" no HEX0 da DE1-SoC
// Ordem {g, f, e, d, c, b, a}
assign HEX0 = 7'b011_1111;`,
      options: [
        "HEX0 tem 8 bits, não 7.",
        "HEX0 na DE1-SoC é anodo comum (ativo em 0): 7'b011_1111 acende apenas o traço central 'g' (mostra '-') em vez de '0'!",
        "A ordem dos pinos é {a, b, c, d, e, f, g}.",
        "Não se pode usar underscore (_) em literais binários."
      ],
      correct: 1,
      explanation: "Na DE1-SoC, 0 ACENDE e 1 APAGA. Para o dígito '0', queremos g=1 (apagado) e f,e,d,c,b,a=0 (acesos) → 7'b100_0000 (7'h40).",
      fixedCode: `// Dígito "0" em anodo comum (ativo em 0): g=1, f..a=0
assign HEX0 = 7'b100_0000;`
    },
    {
      id: 6,
      title: "Bug #6 — case sem default",
      code: `always @(*) begin
  case (op)
    2'b00: res = a + b;
    2'b01: res = a - b;
    2'b10: res = a & b;
  endcase
end`,
      options: [
        "Faltou cobrir o caso 2'b11 (ou colocar default): para op == 2'b11, 'res' não recebe valor e infere LATCH.",
        "case só funciona dentro de always @(posedge clk).",
        "Não é permitido somar e subtrair no mesmo case.",
        "Faltou break no final de cada linha do case."
      ],
      correct: 0,
      explanation: "Verilog não usa 'break' (executa só o ramo correspondente), mas exige cobertura total em always @(*). Sem o caso 2'b11 ou 'default:', o sintetizador cria Latch para reter 'res'.",
      fixedCode: `always @(*) begin
  case (op)
    2'b00:   res = a + b;
    2'b01:   res = a - b;
    2'b10:   res = a & b;
    default: res = 4'd0; // garante circuito 100% combinacional
  endcase
end`
    },
    {
      id: 7,
      title: "Bug #7 — Código Não-Sintetizável no RTL",
      code: `module pisca_led (
  input  wire clk,
  output reg  led
);
  always @(posedge clk) begin
    #500000000 led <= ~led;
    $display("LED = %b", led);
  end
endmodule`,
      options: [
        "A inversão ~led não existe em Verilog.",
        "#delay e $display são comandos de SIMULAÇÃO (testbench) e são ignorados/rejeitados na síntese para FPGA; temporização real exige contador de clock.",
        "led deveria ser wire.",
        "Faltou declarar input clk como reg."
      ],
      correct: 1,
      explanation: "Na placa FPGA não existe 'esperar #500ns' mágico! Comandos com # e $ ($display, $monitor, $finish) servem apenas para Testbench. No hardware real, você conta pulsos do CLOCK_50.",
      fixedCode: `module pisca_led (
  input  wire clk, rst_n,
  output reg  led
);
  reg [24:0] cnt;
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin cnt <= 25'd0; led <= 1'b0; end
    else if (cnt == 25'd24_999_999) begin
      cnt <= 25'd0;
      led <= ~led;
    end else
      cnt <= cnt + 25'd1;
  end
endmodule`
    },
    {
      id: 8,
      title: "Bug #8 — Lista de Sensibilidade Incompleta",
      code: `always @(a) begin
  y = a | b;
end`,
      options: [
        "O sinal 'b' ficou fora da lista de sensibilidade: na simulação, se 'b' mudar e 'a' ficar parado, 'y' não atualiza (divergência simulação vs. hardware). Use always @(*).",
        "O operador | faz redução e não OR bit a bit.",
        "always @(a) cria um Flip-Flop disparado por borda.",
        "Não há erro algum nesse trecho."
      ],
      correct: 0,
      explanation: "Sempre use always @(*) (ou always @*) em blocos combinacionais! Esquecer um sinal na lista faz a simulação se comportar diferente do circuito sintetizado no FPGA.",
      fixedCode: `always @(*) begin
  y = a | b; // sensível automaticamente a TODAS as entradas lidas
end`
    }
  ],

  exam: [
    {
      num: 1,
      area: "Arquitetura · Unidade 1",
      tagClass: "",
      title: "Complemento de 2, Overflow e IEEE 754",
      prompt: "Considere um sistema de 8 bits em Complemento de 2. Sobre a soma <code>(+95) + (+40)</code> e sobre a representação do número <code>-13,25</code> em IEEE 754 (32 bits), assinale a alternativa <strong>correta</strong>:",
      options: [
        "Em (+95) + (+40) não há overflow, pois o carry-out é 0; e -13,25 em IEEE 754 é 0xC1540000.",
        "Em (+95) + (+40) ocorre overflow (resultado binário 1000_0111 = -121); e -13,25 em IEEE 754 é 0xC1540000.",
        "Em (+95) + (+40) ocorre overflow; e -13,25 em IEEE 754 tem expoente armazenado igual a 127 (0111_1111).",
        "Em (+95) + (+40) não há overflow porque +135 cabe em 8 bits com sinal."
      ],
      correct: 1,
      solution: `
<div class="math-box">
<strong>Parte 1 — (+95) + (+40) em 8 bits C2 (faixa -128 a +127):</strong>
• +95 = 0101_1111  |  +40 = 0010_1000
• Soma = 1000_0111 (MSB virou 1 → -121!).
Dois positivos geraram negativo → <span class="hl-red">OVERFLOW</span> (e +135 > +127).

<strong>Parte 2 — (-13,25) em IEEE 754 (32 bits):</strong>
• S = 1 (negativo)
• 13,25 = 1101,01₂ = 1,10101₂ × 2³
• E = 3 + 127 = 130 = 1000_0010₂
• M = 10101000000000000000000
• Agrupando em hex: 1100 0001 0101 0100 0000 0000 0000 0000 = <span class="hl-green">0xC1540000</span>.
</div>`
    },
    {
      num: 2,
      area: "Arquitetura · Unidade 2",
      tagClass: "",
      title: "Barramentos, Memória e Ciclo FDE",
      prompt: "Uma CPU possui barramento de endereços de <code>16 bits</code> e barramento de dados de <code>8 bits</code> (memória endereçável por byte). Qual é a capacidade máxima endereçável e qual registrador recebe o endereço da próxima instrução no início do <em>Fetch</em>?",
      options: [
        "16 KB; o registrador IR recebe o endereço vindo do PC.",
        "64 KB; o registrador MAR recebe o endereço vindo do PC.",
        "64 KB; o registrador MBR recebe o endereço vindo da ULA.",
        "128 KB; o registrador PC recebe o endereço vindo do MAR."
      ],
      correct: 1,
      solution: `
<div class="math-box">
• Capacidade: 2¹⁶ posições × 1 byte = 65.536 bytes = <span class="hl-green">64 KB</span>.
• Início do Fetch: <span class="hl-cyan">MAR ← PC</span> (o MAR coloca o endereço no barramento de endereços; em seguida MBR recebe o conteúdo lido da memória e transfere para o IR).
</div>`
    },
    {
      num: 3,
      area: "Arquitetura · Unidade 2",
      tagClass: "",
      title: "Hierarquia de Memória, Pipeline e RISC vs. CISC",
      prompt: "Sobre desempenho de CPUs modernas, assinale a afirmação <strong>CORRETA</strong>:",
      options: [
        "O pipeline reduz a latência individual de cada instrução pela metade, mas não altera o throughput.",
        "A arquitetura RISC utiliza instruções de tamanho variável e permite operar direto na memória RAM sem instruções Load/Store.",
        "A Cache explora a localidade temporal (reuso próximo no tempo) e espacial (endereços vizinhos), e o pipeline aumenta o throughput (vazão) sobrepondo estágios de instruções diferentes.",
        "Na arquitetura de Von Neumann, dados e instruções trafegam por barramentos fisicamente separados, eliminando o gargalo de memória."
      ],
      correct: 2,
      solution: `
<div class="math-box">
• (A) Falsa: pipeline aumenta o <strong>throughput</strong>, não reduz a latência de 1 instrução isolada.
• (B) Falsa: isso descreve CISC; RISC é <strong>Load/Store</strong> com instruções de tamanho fixo.
• (C) <span class="hl-green">CORRETA</span>: resume exatamente Cache (temporal + espacial) e Pipeline (throughput).
• (D) Falsa: barramentos separados caracterizam a arquitetura <strong>Harvard</strong>, não Von Neumann.
</div>`
    },
    {
      num: 4,
      area: "Lógica Digital & FPGA · UP1/UP2.1",
      tagClass: "verilog",
      title: "LUTs, CPLD vs. FPGA e Tecnologia Cyclone V",
      prompt: "Um FPGA Cyclone V implementa funções lógicas combinacionais usando LUTs. Quantos bits de memória SRAM uma <code>LUT de 4 entradas</code> possui para armazenar qualquer função booleana de 4 variáveis, e qual a característica da tecnologia SRAM?",
      options: [
        "8 bits; não-volátil (mantém o circuito sem energia).",
        "16 bits; volátil (perde a configuração ao desligar e precisa recarregar no boot).",
        "16 bits; OTP (programável uma única vez, como antifusível).",
        "4 bits; volátil."
      ],
      correct: 1,
      solution: `
<div class="math-box">
• LUT de <em>k</em> entradas = 2ᵏ bits → para k = 4: 2⁴ = <span class="hl-green">16 bits</span> (16 linhas da tabela-verdade).
• Tecnologia <strong>SRAM</strong> (usada na família Cyclone V): <span class="hl-amber">volátil</span> e infinitamente reprogramável.
</div>`
    },
    {
      num: 5,
      area: "Verilog · UP2.2/UP3",
      tagClass: "verilog",
      title: "Modelagem, wire vs. reg, = vs. <= e Latch",
      prompt: "Sobre boas práticas de síntese em Verilog, qual alternativa está <strong>100% CORRETA</strong>?",
      options: [
        "Toda variável declarada como reg sempre vira um Flip-Flop no FPGA.",
        "Em always @(*) deve-se usar atribuição bloqueante (=) e garantir cobertura total (else/default) para não inferir Latch; em always @(posedge clk) usa-se não-bloqueante (<=).",
        "Em always @(posedge clk) deve-se usar atribuição bloqueante (=) para atualizar registradores em paralelo.",
        "assign só pode atribuir valores a variáveis declaradas como reg."
      ],
      correct: 1,
      solution: `
<div class="math-box">
• <code>reg</code> em <code>always @(*)</code> vira <strong>lógica combinacional</strong> (portas/LUTs), NÃO Flip-Flop!
• Regra de ouro da prova:
  - Combinacional (<code>always @(*)</code>) → <span class="hl-amber">=</span> (bloqueante) + cobrir todos os casos (<code>else</code> / <code>default</code>) para evitar <strong>Latch</strong>.
  - Sequencial (<code>always @(posedge clk)</code>) → <span class="hl-green">&lt;=</span> (não-bloqueante).
  - <code>assign</code> dirige sempre <code>wire</code>.
</div>`
    },
    {
      num: 6,
      area: "DE1-SoC · UP4/UP5",
      tagClass: "verilog",
      title: "Pinagem, Clock 50 MHz e Lógica Invertida na DE1-SoC",
      prompt: "Na placa DE1-SoC, você precisa gerar um pulso de <code>1 segundo</code> a partir de <code>CLOCK_50</code> (50 MHz) e exibir o dígito <code>1</code> em <code>HEX0[6:0]</code>. Quais valores são corretos?",
      options: [
        "Contar de 0 até 49_999_999 (26 bits) e HEX0 = 7'b111_1001 (ativo em 0, acende b e c).",
        "Contar de 0 até 24_999_999 (25 bits) e HEX0 = 7'b000_0110 (ativo em 1, acende b e c).",
        "Contar de 0 até 50_000_000 (25 bits) e HEX0 = 7'b111_1001.",
        "Usar #1000000000 no RTL e HEX0 = 7'b100_0000."
      ],
      correct: 0,
      solution: `
<div class="math-box">
• 1 segundo a 50 MHz = 50.000.000 ciclos → de <code>0</code> até <span class="hl-green">49_999_999</span>.
• Como 2²⁵ = 33.554.432 (menor que 50M) e 2²⁶ = 67.108.864 (cabe!), precisamos de <span class="hl-cyan">26 bits</span> (<code>[25:0]</code>).
• Dígito <strong>1</strong> em <code>HEX0[6:0] = {g,f,e,d,c,b,a}</code> (ativo em 0): apenas <code>b</code> e <code>c</code> valem 0 → <span class="hl-green">7'b111_1001</span> (<code>7'h79</code>).
</div>`
    },
    {
      num: 7,
      area: "Questão Integradora · DE1-SoC + ULA em Verilog",
      tagClass: "integradora",
      title: "Projeto Completo: ULA de 4 bits Registrada na Placa DE1-SoC",
      isOpenEnded: true,
      prompt: `Projete em <strong>Verilog sintetizável</strong> o módulo top-level <code>ula_de1soc</code> para a placa DE1-SoC com os seguintes requisitos:<br>
      • <code>SW[3:0]</code> = operando <code>A</code> (4 bits sem sinal); <code>SW[7:4]</code> = operando <code>B</code> (4 bits sem sinal);<br>
      • <code>SW[9:8]</code> = seleção de operação: <code>00</code> → <code>A + B</code>, <code>01</code> → <code>A - B</code>, <code>10</code> → <code>A &amp; B</code>, <code>11</code> → <code>A ^ B</code>;<br>
      • <code>CLOCK_50</code> registra o resultado e a flag de carry/borrow em Flip-Flops, com reset assíncrono ativo em <code>0</code> no botão <code>KEY[0]</code>;<br>
      • <code>LEDR[3:0]</code> mostra o resultado de 4 bits; <code>LEDR[9]</code> mostra o <em>carry-out / borrow</em> (apenas em soma/subtração; <code>0</code> nas operações lógicas);<br>
      • <code>HEX0[6:0]</code> exibe o resultado em hexadecimal (<code>0–F</code>) respeitando a lógica <strong>anodo comum (ativo em 0)</strong>.<br>
      <em>Tente estruturar o código no papel (bloco combinacional + bloco sequencial + decodificador HEX0) e clique abaixo para conferir o gabarito sintetizável completo.</em>`,
      solution: `
<p><strong>Checklist do que o professor avalia nesta questão:</strong> (1) separação limpa entre lógica combinacional <code>always @(*)</code> com <code>=</code> e <code>default</code> (sem latch) e registradores <code>always @(posedge CLOCK_50 or negedge KEY[0])</code> com <code><=</code>; (2) uso correto de <code>!KEY[0]</code> (ativo em 0); (3) captura do 5º bit <code>{carry_comb, res_comb}</code>; (4) decodificador <code>HEX0</code> com lógica invertida <code>{g,f,e,d,c,b,a}</code>.</p>
<div class="code-block">
  <div class="code-header">
    <span>ula_de1soc.v — Verilog 100% sintetizável (Cyclone V / DE1-SoC)</span>
    <button type="button" class="copy-btn" data-copy-target>Copiar</button>
  </div>
  <pre><code class="language-verilog">module ula_de1soc (
    input  wire       CLOCK_50,
    input  wire [3:0] KEY,      // KEY[0] = reset assíncrono ativo em 0
    input  wire [9:0] SW,       // SW[3:0]=A, SW[7:4]=B, SW[9:8]=OP
    output wire [9:0] LEDR,     // LEDR[3:0]=resultado, LEDR[9]=carry/borrow
    output reg  [6:0] HEX0      // Anodo comum (ativo em 0): {g,f,e,d,c,b,a}
);
    wire [3:0] a  = SW[3:0];
    wire [3:0] b  = SW[7:4];
    wire [1:0] op = SW[9:8];

    // Sinais combinacionais da ULA
    reg [3:0] res_comb;
    reg       carry_comb;

    // 1) Bloco Combinacional da ULA (= bloqueante, sem latch)
    always @(*) begin
        res_comb   = 4'd0;
        carry_comb = 1'b0;
        case (op)
            2'b00: {carry_comb, res_comb} = {1'b0, a} + {1'b0, b}; // Soma
            2'b01: {carry_comb, res_comb} = {1'b0, a} - {1'b0, b}; // Subtração
            2'b10: begin res_comb = a &amp; b; carry_comb = 1'b0; end  // AND
            2'b11: begin res_comb = a ^ b; carry_comb = 1'b0; end  // XOR
            default: begin res_comb = 4'd0; carry_comb = 1'b0; end
        endcase
    end

    // 2) Bloco Sequencial (Flip-Flops com <= e reset assíncrono em !KEY[0])
    reg [3:0] res_reg;
    reg       carry_reg;

    always @(posedge CLOCK_50 or negedge KEY[0]) begin
        if (!KEY[0]) begin
            res_reg   &lt;= 4'd0;
            carry_reg &lt;= 1'b0;
        end else begin
            res_reg   &lt;= res_comb;
            carry_reg &lt;= carry_comb;
        end
    end

    // Saída nos LEDs vermelhos (ativos em 1)
    assign LEDR[3:0] = res_reg;
    assign LEDR[8:4] = 5'b00000;
    assign LEDR[9]   = carry_reg;

    // 3) Decodificador 4 bits -> HEX0 (anodo comum: 0 acende, 1 apaga)
    always @(*) begin
        case (res_reg)
            4'h0: HEX0 = 7'b100_0000; // 0
            4'h1: HEX0 = 7'b111_1001; // 1
            4'h2: HEX0 = 7'b010_0100; // 2
            4'h3: HEX0 = 7'b011_0000; // 3
            4'h4: HEX0 = 7'b001_1001; // 4
            4'h5: HEX0 = 7'b001_0010; // 5
            4'h6: HEX0 = 7'b000_0010; // 6
            4'h7: HEX0 = 7'b111_1000; // 7
            4'h8: HEX0 = 7'b000_0000; // 8
            4'h9: HEX0 = 7'b001_0000; // 9
            4'hA: HEX0 = 7'b000_1000; // A
            4'hB: HEX0 = 7'b000_0011; // b
            4'hC: HEX0 = 7'b100_0110; // C
            4'hD: HEX0 = 7'b010_0001; // d
            4'hE: HEX0 = 7'b000_0110; // E
            4'hF: HEX0 = 7'b000_1110; // F
            default: HEX0 = 7'b111_1111;
        endcase
    end
endmodule</code></pre>
</div>`
    }
  ]
};
