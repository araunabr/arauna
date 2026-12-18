# Registro — Apresentação JEF.FPV RC1 (18/12/2026)
## Fontes
Trello (cartão OPORTUNIDADE JEF.FPV), manifesto.json do portfólio (8 filmes), registro V16, Pricing Lab V1.0, proposta vigente.
## Decisões
HTML/CSS/JS puro, sem dependências; motion por 4 primitivas (reveal, mask, kinetic, step) + View Transitions + parallax; GSAP não usado.
Mídias reais obtidas do site oficial jefpv.com (trechos de 14 s, 720p, para prévia; originais no Drive). Sem arquivo, fallback tipográfico.
RC2: logomarca oficial ARAUNA.BR (assets/logo, original do Drive "arauna logo completa horizontal", variante clara, PNG 1098×235); hashchange; JEF.FPV sem logo oficial localizado (wordmark provisório mantido).
Slide 15 sem valor e slide 16 com R$ 250 como referência sujeita a aprovação. Nenhuma margem/limite no código.
## Lacunas
Logomarcas oficiais ARAUNA.BR/JEF.FPV não localizadas no Drive nesta busca; usado wordmark tipográfico provisório. jefpv.com acessado só para mídia e identidade do perfil (@jef.fpv confirmado no HTML); auditoria técnica e Instagram não feitos.
## Testes (Chromium/Playwright, file://)
PASS: 16 slides capturados (desktop 1920×1080, mobile 390×844, movimento reduzido); sem overflow; sem erros JS; navegação por teclado ida e volta. NÃO testados: reprodução de vídeo, Safari/dispositivo físico, desempenho, offline com mídias, ASCG/QG completos.
## Testes RC2 (Chromium, contexto offline, único script)
PASS: 8/8 vídeos reproduzem (14 s, 1280×720, sem erro); logo carregada; 8 capas; 0 requisições falhas e 0 erros de console; alternância A/B/lado a lado; lang=pt-BR, 0 imagens sem alt, 0 botões sem nome, 1 h1.
Observação: "offline" do Chromium não bloqueia file://; a ausência de dependências remotas foi confirmada por 0 requisições externas.
Desempenho (headless, sem GPU): quadros p50 33 ms, p95 100 ms em 15 transições — indicativo, não conclusivo; medir em hardware real.
Não testado: Safari/dispositivo físico, leitor de tela, contraste automatizado.
