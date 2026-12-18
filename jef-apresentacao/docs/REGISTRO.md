# Registro — Apresentação JEF.FPV RC1 (18/12/2026)
## Fontes
Trello (cartão OPORTUNIDADE JEF.FPV), manifesto.json do portfólio (8 filmes), registro V16, Pricing Lab V1.0, proposta vigente.
## Decisões
HTML/CSS/JS puro, sem dependências; motion por 4 primitivas (reveal, mask, kinetic, step) + View Transitions + parallax; GSAP não usado.
Mídias reais obtidas do site oficial jefpv.com (trechos de 14 s, 720p, para prévia; originais no Drive). Sem arquivo, fallback tipográfico.
Slide 15 sem valor e slide 16 com R$ 250 como referência sujeita a aprovação. Nenhuma margem/limite no código.
## Lacunas
Logomarcas oficiais ARAUNA.BR/JEF.FPV não localizadas no Drive nesta busca; usado wordmark tipográfico provisório. jefpv.com acessado só para mídia e identidade do perfil (@jef.fpv confirmado no HTML); auditoria técnica e Instagram não feitos.
## Testes (Chromium/Playwright, file://)
PASS: 16 slides capturados (desktop 1920×1080, mobile 390×844, movimento reduzido); sem overflow; sem erros JS; navegação por teclado ida e volta. NÃO testados: reprodução de vídeo, Safari/dispositivo físico, desempenho, offline com mídias, ASCG/QG completos.
