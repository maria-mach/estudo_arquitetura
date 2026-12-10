# Estudo de Arquitetura de Computadores, Lógica Digital, Verilog & DE1-SoC

Site estático, rápido e interativo (**HTML5 + CSS3 + JavaScript puro**, sem dependências de build ou backend) desenvolvido como **Curso Intensivo de Véspera de Prova** de Arquitetura de Computadores, Sistemas Digitais, Verilog e Placa FPGA **Intel/Altera DE1-SoC** (Cyclone V `5CSEMA5F31C6`).

## Estrutura do Repositório

```text
estudo_arquitetura/
├── index.html      # Conteúdo completo dos 5 módulos, 3 laboratórios e simulado final
├── css/
│   └── style.css   # Tema escuro técnico (Hardware & Engenharia) responsivo
├── js/
│   ├── data.js     # 15 exercícios resolvidos, 8 bugs de Verilog e simulado de 7 questões
│   └── app.js      # Calculadora C2/Overflow, Simulador HEX0[6:0], Caça-Erros e progresso
├── .nojekyll       # Compatibilidade imediata com GitHub Pages
└── README.md
```

## Conteúdo do Curso

1. **Módulo 1 — Bases Numéricas, Complemento de 2 e IEEE 754 (Unidade 1):** conversões Binário ↔ Decimal ↔ Hexadecimal, inteiros com sinal (Sinal-Magnitude, C1 vs. C2), detecção de *overflow*, ponto flutuante IEEE 754 (32 bits) e ASCII vs. UTF-8.
2. **Módulo 2 — CPU, Memória, Barramentos e Pipeline (Unidade 2):** Arquitetura (ISA) vs. Organização, Von Neumann vs. Harvard, ciclo FDE (`PC`, `MAR`, `MBR/MDR`, `IR`, ULA, UC, Flags), capacidade de memória por barramentos, hierarquia de memória, localidade temporal/espacial, pipeline (*hazards*) e RISC vs. CISC.
3. **Módulo 3 — Lógica Digital, Dispositivos Programáveis e LUTs (UP1 e UP2.1):** portas lógicas, Leis de De Morgan, combinacional vs. sequencial, SPLD/CPLD/FPGA/SoC, tecnologias SRAM/Flash/Antifusível, tabelas LUT ($2^k$ linhas) e *Switch Matrix*.
4. **Módulo 4 — Verilog na Prática e Caça-Erros (UP2.2 e UP3):** concorrência em hardware, 3 estilos de modelagem, `wire` vs. `reg`, literais e operadores, bloqueante (`=`) vs. não-bloqueante (`<=`), prevenção de *Latch*, FSM Moore vs. Mealy e 3 esqueletos de código para decorar.
5. **Módulo 5 — Placa DE1-SoC e Fluxo até o Chip (UP4 e UP5):** fluxo RTL → Testbench → Síntese/*Place & Route* → `.qsf` → Bitstream (JTAG), `CLOCK_50`, `SW[9:0]`, `LEDR[9:0]`, `KEY[3:0]` (ativo em `0`, *debouncing* e sincronizador de 2 FFs) e `HEX0[6:0]` (anodo comum `{g,f,e,d,c,b,a}`).

## Recursos Interativos

- **Calculadora de Bases, Complemento de 2 e Overflow** (4 e 8 bits, edição direta de bits, carries e explicação automática).
- **Treinador de Caça-Erros em Verilog** (8 bugs clássicos de prova com correção sintetizável).
- **Simulador Interativo do Display `HEX0[6:0]`** (lógica invertida / anodo comum com presets `0–F` e literal Verilog pronto).
- **15 Exercícios de Fixação** (3 por módulo) com resolução passo a passo.
- **Simulado Final Completo (7 Questões):** 3 de Arquitetura + 3 de Verilog/FPGA + 1 Integradora (ULA de 4 bits completa na DE1-SoC).
- **Progresso salvo localmente** via `localStorage`.

## Como Executar Localmente

Basta abrir o arquivo `index.html` diretamente no navegador (duplo clique), ou servir com um servidor local simples:

```bash
python3 -m http.server 8000
# Acesse http://localhost:8000
```

## Como Publicar no GitHub Pages

1. Faça commit e push dos arquivos para a branch `main` do repositório `maria-mach/estudo_arquitetura`:
   ```bash
   git add .
   git commit -m "Adiciona curso intensivo de Arquitetura, Verilog e DE1-SoC"
   git push -u origin main
   ```
2. No GitHub, acesse **Settings → Pages**.
3. Em **Source**, selecione **Deploy from a branch**, escolha `main` e pasta `/ (root)`, e clique em **Save**.
4. Em poucos minutos o site estará disponível em `https://maria-mach.github.io/estudo_arquitetura/`.
