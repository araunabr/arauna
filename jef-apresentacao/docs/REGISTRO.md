# Registro — Apresentação JEF.FPV RC1 (18/12/2026)
## Fontes
Trello (cartão OPORTUNIDADE JEF.FPV), manifesto.json do portfólio (8 filmes), registro V16, Pricing Lab V1.0, proposta vigente.
## Decisões
HTML/CSS/JS puro, sem dependências; motion por 4 primitivas (reveal, mask, kinetic, step) + View Transitions + parallax; GSAP não usado.
Mídias reais obtidas do site oficial jefpv.com (trechos de 14 s, 720p, para prévia; originais no Drive). Sem arquivo, fallback tipográfico.
RC2: logomarca oficial ARAUNA.BR (assets/logo, original do Drive "arauna logo completa horizontal", variante clara, PNG 1098×235); hashchange; JEF.FPV sem logo oficial localizado (wordmark provisório mantido).
Nenhum dado comercial interno no código.
## Lacunas
Logomarcas oficiais ARAUNA.BR/JEF.FPV não localizadas no Drive nesta busca; usado wordmark tipográfico provisório. jefpv.com acessado só para mídia e identidade do perfil (@jef.fpv confirmado no HTML); auditoria técnica e Instagram não feitos.
## Testes (Chromium/Playwright, file://)
PASS: 16 slides capturados (desktop 1920×1080, mobile 390×844, movimento reduzido); sem overflow; sem erros JS; navegação por teclado ida e volta. NÃO testados: reprodução de vídeo, Safari/dispositivo físico, desempenho, offline com mídias, ASCG/QG completos.
## Testes RC2 (Chromium, contexto offline, único script)
PASS: 8/8 vídeos reproduzem (14 s, 1280×720, sem erro); logo carregada; 8 capas; 0 requisições falhas e 0 erros de console; alternância A/B/lado a lado; lang=pt-BR, 0 imagens sem alt, 0 botões sem nome, 1 h1.
Observação: "offline" do Chromium não bloqueia file://; a ausência de dependências remotas foi confirmada por 0 requisições externas.
Desempenho (headless, sem GPU): quadros p50 33 ms, p95 100 ms em 15 transições — indicativo, não conclusivo; medir em hardware real.
Não testado: Safari/dispositivo físico, leitor de tela, contraste automatizado.
## RC3 (refinamento cinematográfico)
Slide 1: vídeo FPV em tela cheia (Exposaj) com letterbox, máscara de linhas, HUD e parallax. Slide 3: mosaico de 8 filmes com entrada automática e prévia em movimento, um vídeo por vez. Slides 2/4/6/7/14: composições com mídia real; mockups desktop/mobile com navegação animada. Slides 8–9: elementos compartilhados entre os caminhos e fusão animada. Slides 12–13/16: atmosfera própria do MEMORIES (serifa, tom quente, player real no mockup). Texto cliente sem notas internas; comparativo sem afirmações absolutas. Logo ARAUNA.BR: variante clara oficial, sobre fundo escuro ou em aba escura nos slides claros (não há variante escura oficial).
## Testes RC3 (Chromium, contexto offline, um script)
PASS: hero reproduz; 8/8 vídeos no player; só 1 prévia por vez no slide 3; navegação por teclado 16 slides ida (20 passos) e volta (20); tela cheia por tecla F; nenhum slide vazio; mockup MEMORIES reproduz; comparativo A/B/lado a lado; 0 erros de console; 0 requisições externas; movimento reduzido mostra tudo. Desempenho headless sem GPU: p50 33 ms, p95 117 ms (indicativo). Não testado: Safari/dispositivo físico, leitor de tela, contraste automatizado, tela cheia dentro da moldura do Claude.
## RC4 (finalização comercial)
Slide 6: botão leva a experiencia.html (visualização exclusiva do site, sem valores; proposta V16 preservada). Slide 7: metade direita trocada por trecho neutro do portfólio (a pessoa da imagem anterior não pôde ser confirmada como Jefferson). Slides 12/13/16: MEMORIES com uma única produção (Porsche Natal): filme principal e capítulos do mesmo filme, player funcional. A demonstração de casamento não foi usada: filme de 2,2 GB e autorização não confirmada. Slides 14/15/16: escopo, investimento e condição especial Pix em etapas controladas pelo apresentador (14 e 15: escopo, investimento, condição Pix, acesso à manutenção; 16: condições, investimento). Módulo opcional "Manutenção e suporte" nos slides 14 e 15 (três modalidades e condições gerais). Texto cliente sem notas internas.
## Testes RC4 (Chromium, file://, sem rede)
PASS: nenhum valor antes do slide 14; slide 6 sem preço e sem link da proposta; etapas 14/15/16; valores 1.450/1.950/250; Pix 450+4×250 e 550+4×350; módulo de manutenção abre, troca de modalidade e fecha com Esc (setas bloqueadas com módulo aberto); capítulos MEMORIES com player; slide 7 reproduz; experiencia.html (hero e 8 filmes reproduzem; sem valores); 0 erros de console; 0 requisições externas. Mobile 390 px inspecionado nos slides 7, 13–16 e módulo. Não testado: Safari/dispositivo físico, leitor de tela, contraste automatizado.
