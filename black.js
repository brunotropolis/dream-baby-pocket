/* SEMANA DE ANO NOVO (28/12/2026) > ÚLTIMA SEMANA (04/01/2027) > ÚLTIMOS DIAS DE 2026 (11/01/2027), troca sozinha pela data (ver FASES): mesma estrutura do contador de Natal, azul-noite, dourado e fogos. Contador de segunda a domingo 23h59 BRT; renova sozinho.
   + selo "Preço de Ano Novo" com brilho e "de R$ 97 por R$ 67" no bloco de preço + cupom no link do checkout.
   Um arquivo só, igual em todas as páginas. Desligar = remover a tag <script src="black.js">. */
(function () {
  // FASES por data (28/12, Bruno). A troca acontece sozinha à 00h de Brasília; nada pra publicar no dia.
  // 'cupom' = R$ 30 (Pocket e Guia); 'esp' = 20% (site do Manual, que define window.BK_CUPOM).
  // Ver antes da hora: ?bk_t=2027-01-04T10:00:00-03:00 ou ?bk_t=2027-01-11T10:00:00-03:00
  // As mesmas datas estão em link-mrn/index.html (bio) e maternidade/linksday/site/index.html.
  var FASES = [
    { de: 0, cls: '', nome: 'SEMANA DE&nbsp;<b>ANO NOVO</b>', rotulo: 'Semana de Ano Novo', selo: 'Preço de <b>Ano Novo</b>', cupom: 'ANONOVO30', esp: 'ANONOVOESPECIAL', frase: '' },
    { de: Date.parse('2027-01-04T00:00:00-03:00'), cls: 'bk-f1', nome: 'ÚLTIMA SEMANA&nbsp;<b>DE ANO NOVO</b>', rotulo: 'Última semana de Ano Novo', selo: 'Preço de <b>Ano Novo</b>', cupom: 'ANONOVO30', esp: 'ANONOVOESPECIAL', frase: '' },
    { de: Date.parse('2027-01-11T00:00:00-03:00'), cls: 'bk-f2', nome: 'ÚLTIMOS DIAS&nbsp;<b>DE 2026</b>', rotulo: 'Últimos dias de 2026: o valor do ano passado ainda em 2027', selo: 'Preço de <b>2026</b>', cupom: 'VALOR2026', esp: 'ESPECIAL2026', frase: 'O valor do ano passado <b>ainda em 2027</b>' }
  ];
  function fase() { var a = agora(), f = FASES[0]; FASES.forEach(function (x) { if (a >= x.de) f = x; }); return f; }
  function cupom() { var f = fase(); return window.BK_CUPOM ? f.esp : f.cupom; }
  var DE = window.BK_DE || 'R$ 97';
  var OURO = '#E7C77D';
  // quiz (perfis): sem barra no topo pra não tirar a experiência do resultado; contador vai pro bloco do preço
  var MODO = window.BLACK_MODO || (location.hostname.indexOf('perfis.') === 0 || location.pathname.indexOf('/quiz/') === 0 ? 'preco' : 'barra');

  // enfeites de Ano Novo (28/12): fogos em SVG no lugar do gorro e da arvore
  var GORRO = '<svg class="bk-gorro" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M21.0 16.0L27.0 16.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M19.5 19.5L23.8 23.8" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M16.0 21.0L16.0 27.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M12.5 19.5L8.2 23.8" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M11.0 16.0L5.0 16.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M12.5 12.5L8.2 8.2" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M16.0 11.0L16.0 5.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M19.5 12.5L23.8 8.2" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M22.5 18.7L25.2 19.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M18.7 22.5L19.8 25.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M13.3 22.5L12.2 25.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M9.5 18.7L6.8 19.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M9.5 13.3L6.8 12.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M13.3 9.5L12.2 6.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M18.7 9.5L19.8 6.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M22.5 13.3L25.2 12.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><circle cx="30.2" cy="16.0" r="1.3" fill="#FFD978"/><circle cx="26.0" cy="26.0" r="1.3" fill="#FFD978"/><circle cx="16.0" cy="30.2" r="1.3" fill="#FFD978"/><circle cx="6.0" cy="26.0" r="1.3" fill="#FFD978"/><circle cx="1.8" cy="16.0" r="1.3" fill="#FFD978"/><circle cx="6.0" cy="6.0" r="1.3" fill="#FFD978"/><circle cx="16.0" cy="1.8" r="1.3" fill="#FFD978"/><circle cx="26.0" cy="6.0" r="1.3" fill="#FFD978"/><circle cx="27.8" cy="20.9" r="1.1" fill="#9FC2FF"/><circle cx="20.9" cy="27.8" r="1.1" fill="#9FC2FF"/><circle cx="11.1" cy="27.8" r="1.1" fill="#9FC2FF"/><circle cx="4.2" cy="20.9" r="1.1" fill="#9FC2FF"/><circle cx="4.2" cy="11.1" r="1.1" fill="#9FC2FF"/><circle cx="11.1" cy="4.2" r="1.1" fill="#9FC2FF"/><circle cx="20.9" cy="4.2" r="1.1" fill="#9FC2FF"/><circle cx="27.8" cy="11.1" r="1.1" fill="#9FC2FF"/><circle cx="16" cy="16" r="2" fill="#fff"/></svg>';
  var ARVORE = '<svg class="bk-arv" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M21.0 16.0L27.0 16.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M19.5 19.5L23.8 23.8" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M16.0 21.0L16.0 27.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M12.5 19.5L8.2 23.8" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M11.0 16.0L5.0 16.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M12.5 12.5L8.2 8.2" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M16.0 11.0L16.0 5.0" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M19.5 12.5L23.8 8.2" stroke="#FFD978" stroke-width="2.2" stroke-linecap="round"/><path d="M22.5 18.7L25.2 19.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M18.7 22.5L19.8 25.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M13.3 22.5L12.2 25.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M9.5 18.7L6.8 19.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M9.5 13.3L6.8 12.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M13.3 9.5L12.2 6.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M18.7 9.5L19.8 6.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><path d="M22.5 13.3L25.2 12.2" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/><circle cx="30.2" cy="16.0" r="1.3" fill="#FFD978"/><circle cx="26.0" cy="26.0" r="1.3" fill="#FFD978"/><circle cx="16.0" cy="30.2" r="1.3" fill="#FFD978"/><circle cx="6.0" cy="26.0" r="1.3" fill="#FFD978"/><circle cx="1.8" cy="16.0" r="1.3" fill="#FFD978"/><circle cx="6.0" cy="6.0" r="1.3" fill="#FFD978"/><circle cx="16.0" cy="1.8" r="1.3" fill="#FFD978"/><circle cx="26.0" cy="6.0" r="1.3" fill="#FFD978"/><circle cx="27.8" cy="20.9" r="1.1" fill="#9FC2FF"/><circle cx="20.9" cy="27.8" r="1.1" fill="#9FC2FF"/><circle cx="11.1" cy="27.8" r="1.1" fill="#9FC2FF"/><circle cx="4.2" cy="20.9" r="1.1" fill="#9FC2FF"/><circle cx="4.2" cy="11.1" r="1.1" fill="#9FC2FF"/><circle cx="11.1" cy="4.2" r="1.1" fill="#9FC2FF"/><circle cx="20.9" cy="4.2" r="1.1" fill="#9FC2FF"/><circle cx="27.8" cy="11.1" r="1.1" fill="#9FC2FF"/><circle cx="16" cy="16" r="2" fill="#fff"/></svg>';
  var CAL26 = '<svg class="bk-arv" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="3" y="6" width="26" height="23" rx="4" fill="#FFF7E2"/><path d="M3 10a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v3H3z" fill="#E2476E"/><path d="M10 3v6M22 3v6" stroke="#FFD978" stroke-width="2.6" stroke-linecap="round"/><text x="16" y="25" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-size="11" font-weight="800" fill="#4A1259">26</text></svg>';
  function icone() { return fase().cls === 'bk-f2' ? CAL26 : ARVORE; }
  var css = '' +
    /* barra */
    '.bk-bar{position:sticky;top:0;z-index:10000;background:linear-gradient(180deg,#124532 0%,#0B2F22 100%);color:#fff;' +
    'font-family:Poppins,Quicksand,system-ui,sans-serif;padding:10px 16px 11px;box-shadow:0 6px 20px rgba(0,0,0,.28)}' +
    '.bk-bar:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;' +
    'background:repeating-linear-gradient(90deg,#C8102E 0 18px,' + OURO + ' 18px 24px,#fff 24px 30px,' + OURO + ' 30px 36px);background-size:200% 100%;animation:bk-linha 240s linear infinite}' +
    '.bk-in{max-width:760px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px}' +
    '.bk-tit{display:flex;flex-direction:column;align-items:flex-start;gap:7px}' +
    '.bk-nome{font-size:15px;font-weight:800;letter-spacing:.16em;line-height:1;color:#fff}' +
    '.bk-nome b{color:' + OURO + ';font-weight:800}' +
    '.bk-datas{display:inline-flex;align-items:center;gap:6px;border:1px solid ' + OURO + ';background:linear-gradient(180deg,#14402F,#0B2B1F);' +
    'box-shadow:0 0 10px rgba(231,199,125,.22),inset 0 1px 0 rgba(255,255,255,.06);color:' + OURO + ';border-radius:6px;padding:4px 10px 4px 8px;' +
    'font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;line-height:1.2;white-space:nowrap}' +
    '.bk-datas svg{flex:none}' +
    '.bk-datas i{font-style:normal;color:rgba(255,255,255,.55);font-weight:700}' +
    '.bk-cd{position:relative;display:flex;align-items:flex-start;gap:3px}.bk-n{position:relative}' +
    '.bk-cd .bk-gorro{position:absolute;width:26px;height:23px;left:-10px;top:-14px;transform:rotate(-24deg);z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}' +
    '.bk-arv{width:15px;height:17px;flex:none;margin-right:6px}.bk-nome{display:flex;align-items:center}' +
    '.bk-cd-lbl{font-size:10px;font-weight:700;color:rgba(255,255,255,.55);text-transform:uppercase;letter-spacing:.12em;align-self:center;margin-right:6px;line-height:1.3;text-align:right}' +
    '.bk-n{display:flex;flex-direction:column;align-items:center;gap:3px}' +
    '.bk-n i{font-style:normal;min-width:36px;padding:6px 4px 5px;text-align:center;border-radius:8px;' +
    'background:linear-gradient(180deg,#14402F,#0B2B1F);border:1px solid rgba(231,199,125,.35);' +
    'color:' + OURO + ';font-size:18px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}' +
    '.bk-n em{font-style:normal;font-size:9px;font-weight:700;color:rgba(255,255,255,.7);text-transform:uppercase;letter-spacing:.1em}' +
    '.bk-sep{color:rgba(231,199,125,.6);font-weight:800;font-size:15px;line-height:30px;margin:0 -1px}' +
    '@media(max-width:560px){.bk-bar{padding:15px 12px 16px}.bk-arv{width:12px;height:14px;margin-right:4px}.bk-cd .bk-gorro{width:22px;height:20px;left:-8px;top:-12px}.bk-in{gap:10px}.bk-tit{gap:6px}' +
    '.bk-nome{font-size:12.5px;letter-spacing:.12em}.bk-bar .bk-nome{white-space:nowrap;font-size:11.5px;letter-spacing:.03em}.bk-in{gap:8px}.bk-datas{font-size:10px;padding:3px 8px 3px 6px}' +
    '.bk-cd-lbl{display:none}.bk-n i{min-width:31px;font-size:15.5px;padding:5px 3px 4px}.bk-n em{font-size:8.5px}.bk-sep{font-size:13px;line-height:26px}}' +
    '@media(max-width:350px){.bk-sep{display:none}.bk-bar .bk-nome{white-space:normal;line-height:1.15}}' +
    '.bk-ult .bk-nd,.bk-ult .bk-sd{display:none}' + /* sáb/dom: sem a casa de dias (é sempre 0) */
    /* preço */
    '.bk-preco{display:flex;flex-direction:column;align-items:center;gap:12px;margin-bottom:10px}.price-card .bk-preco{margin-bottom:14px}' +
    '.bk-selo{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(180deg,#D21B35,#A3102A);color:#fff;' +
    'font-family:Poppins,Quicksand,system-ui,sans-serif;font-size:11.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;' +
    'padding:7px 18px 7px 14px;border-radius:100px;border:1.5px solid ' + OURO + ';box-shadow:0 0 0 3px rgba(15,58,43,.12);animation:bk-pulso 2.4s ease-in-out infinite}' +
    '.bk-selo:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);' +
    'background:linear-gradient(90deg,transparent,rgba(255,240,190,.55),transparent);animation:bk-brilho 2.8s ease-in-out infinite}' +
    '.bk-selow{position:relative;display:inline-block}' +'.bk-selow .bk-gorro{position:absolute;width:30px;height:26px;left:-12px;top:-15px;transform:rotate(-22deg);z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}' +'.bk-selo .bk-arv{width:15px;height:18px;margin:0}' +'.bk-selo b{color:' + OURO + ';font-weight:800}' +'.bk-selo .bk-dot{width:7px;height:7px;border-radius:50%;background:' + OURO + ';box-shadow:0 0 8px ' + OURO + '}' +
    '.bk-de{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;font-size:15px;font-weight:600;opacity:.85}' +
    '.bk-de s,.price-card .price-de s{text-decoration-thickness:2px;text-decoration-color:#e0483e}' +
    '.bk-eco{background:#0F3A2B;color:' + OURO + ';font-size:11.5px;font-weight:800;letter-spacing:.06em;padding:3px 9px;border-radius:6px;opacity:1}' +
    '.bk-box{position:relative;overflow:hidden;width:100%;max-width:340px;margin:0 auto 4px;background:linear-gradient(180deg,#124532,#0B2F22);border:1px solid rgba(231,199,125,.6);' +
    'border-radius:16px;padding:14px 14px 12px;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:Poppins,Quicksand,system-ui,sans-serif;animation:bk-pulso 2.4s ease-in-out infinite}' +
    '.bk-box:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;transform:skewX(-20deg);pointer-events:none;' +
    'background:linear-gradient(90deg,transparent,rgba(255,240,190,.18),transparent);animation:bk-brilho 3.2s ease-in-out infinite}' +
    '.bk-box .bk-nome{font-size:14px}.bk-box .bk-tit{align-items:center}.bk-box .bk-n i{min-width:40px;font-size:19px}' +
    '@media (prefers-reduced-motion:reduce){.bk-box,.bk-box:after{animation:none}}' +
    '@keyframes bk-pulso{0%,100%{box-shadow:0 0 0 0 rgba(231,199,125,.0),0 6px 16px rgba(0,0,0,.25)}50%{box-shadow:0 0 0 6px rgba(231,199,125,.18),0 6px 22px rgba(231,199,125,.35)}}' +
    '@keyframes bk-brilho{0%{left:-60%}55%,100%{left:130%}}' +
    '@keyframes bk-linha{0%{background-position:200% 0}100%{background-position:-200% 0}}' +
    '@media (prefers-reduced-motion:reduce){.bk-selo,.bk-selo:after,.bk-bar:after{animation:none}}';
  /* tema Ano Novo (28/12). Voltar ao Natal = backup gestor-trafego/backups/black.PRE-ULTIMA-SEMANA-20261228.js */
  css += '' +
    ".bk-bar{background:linear-gradient(180deg,#1B2C66 0%,#0A1230 100%)}" +
    ".bk-bar:after{height:3px;background:linear-gradient(90deg,#B98A2E,#FFE9A8,#B98A2E,#FFE9A8,#B98A2E);background-size:200% 100%}" +
    ".bk-box{background:radial-gradient(120% 90% at 50% 0%,#2A4190 0%,#14204F 55%,#0A1230 100%);border:2px solid #F0D28A;max-width:360px;padding:18px 14px 16px;gap:13px}" +
    ".bk-nome b{color:#FFD978}.bk-box .bk-nome{font-size:16px;letter-spacing:.06em;white-space:nowrap}" +
    ".bk-arv{width:20px;height:20px;margin-right:6px}.bk-box .bk-arv{width:24px;height:24px}" +
    ".bk-datas{background:rgba(6,11,32,.6);border-color:#F0D28A;color:#FFD978}.bk-datas i{color:#fff}" +
    ".bk-n i{background:linear-gradient(180deg,#FFFFFF,#F6E3B0);border-color:#F0D28A;color:#14204F;box-shadow:0 3px 8px rgba(3,6,20,.5)}" +
    ".bk-n em{color:#fff;font-weight:800}.bk-sep,.bk-cd-lbl{color:#FFD978}" +
    ".bk-box .bk-n i{min-width:50px;font-size:26px;padding:9px 4px 8px}.bk-box .bk-n em{font-size:10px}.bk-box .bk-sep{font-size:20px;line-height:44px}.bk-box .bk-cd{gap:5px}" +
    ".bk-cd .bk-gorro{width:24px;height:24px;left:-12px;top:-12px;transform:none}.bk-box .bk-cd .bk-gorro{width:32px;height:32px;left:-16px;top:-16px}" +
    ".bk-selo{background:linear-gradient(180deg,#22367C,#0F1A44)}.bk-selo b{color:#FFD978}.bk-selo .bk-arv{width:18px;height:18px}.bk-selow .bk-gorro{width:32px;height:32px;left:-14px;top:-15px;transform:none}" +
    ".bk-eco{background:#14204F}" +
    "@media(max-width:560px){.bk-bar .bk-arv{width:16px;height:16px;margin-right:4px}.bk-bar .bk-nome{font-size:12.5px}.bk-box .bk-nome{font-size:15px}.bk-bar .bk-n i{min-width:31px;font-size:16px}.bk-box .bk-n i{min-width:46px;font-size:24px}.bk-bar .bk-cd .bk-gorro{width:20px;height:20px;left:-9px;top:-10px}}" +
    "@media(max-width:350px){.bk-bar .bk-nome{white-space:nowrap;font-size:10px;letter-spacing:0}.bk-bar .bk-arv{width:13px;height:13px;margin-right:3px}.bk-bar .bk-n i{min-width:28px;font-size:14px}.bk-box .bk-nome{font-size:13px;letter-spacing:.02em}.bk-box .bk-n i{min-width:42px;font-size:21px}}";
  // fase 11/01: ameixa e dourado, folhinha de 2026 e a frase embaixo
  css += '' +
    ".bk-frase{display:none}.bk-f2 .bk-frase{display:block;font-weight:600;letter-spacing:.02em;line-height:1.25;color:#fff}.bk-frase b{color:#FFD978;font-weight:800;white-space:nowrap}" +
    ".bk-f2 .bk-bar .bk-frase{max-width:760px;margin:9px auto 0;font-size:13.5px;text-align:center}.bk-f2 .bk-box .bk-frase{font-size:13.5px;text-align:center;margin-top:-3px}" +
    ".bk-f2 .bk-bar{background:linear-gradient(180deg,#6B1D7D 0%,#320A3E 100%)}" +
    ".bk-f2 .bk-box{background:radial-gradient(120% 90% at 50% 0%,#8A2BA0 0%,#4A1259 55%,#2B0836 100%)}" +
    ".bk-f2 .bk-datas{background:rgba(32,5,41,.6)}.bk-f2 .bk-n i{color:#4A1259}" +
    ".bk-f2 .bk-selo{background:linear-gradient(180deg,#7A2390,#3A0D47)}.bk-f2 .bk-eco{background:#4A1259}" +
    ".bk-f2 .bk-gorro{display:none}" +
    ".bk-f1 .bk-box .bk-nome{font-size:14px;letter-spacing:.03em}" +
    "@media(max-width:560px){.bk-f2 .bk-bar{padding:11px 12px 12px}.bk-f2 .bk-bar .bk-frase{font-size:12.5px;margin-top:8px}.bk-f2 .bk-box .bk-frase{font-size:12px;letter-spacing:0}.bk-f1 .bk-bar .bk-nome{font-size:10.5px;letter-spacing:0}.bk-f1 .bk-bar .bk-in{gap:6px}.bk-f1 .bk-box .bk-nome{font-size:13px}}" +
    "@media(max-width:374px){.bk-f1 .bk-bar .bk-sep{display:none}}" +
    "@media(max-width:350px){.bk-f1 .bk-bar .bk-nome{font-size:9.5px}.bk-f1 .bk-box .bk-nome{font-size:10.5px;letter-spacing:0}.bk-f1 .bk-box .bk-nome .bk-arv{width:15px;height:15px;margin-right:4px}.bk-f1 .bk-bar .bk-gorro{display:none}.bk-f2 .bk-bar .bk-frase{font-size:11.5px}}";
  // desktop (>= 980px): um conjunto só, centralizado: chamada (frase embaixo) | datas | termina em + contador. Celular não muda.
  css += '' +
    ".bk-bar .bk-fr-d{display:none!important}" +
    "@media(min-width:561px){.bk-bar .bk-cd-lbl{white-space:nowrap}.bk-bar .bk-cd-lbl br{display:none}}" +
    "@media(min-width:980px){.bk-bar{padding:14px 24px 15px}.bk-bar .bk-in{max-width:1080px;justify-content:center;gap:40px}" +
    ".bk-bar .bk-tit{display:grid;grid-template-columns:auto auto;column-gap:40px;row-gap:6px;align-items:center}" +
    ".bk-bar .bk-nome{grid-column:1;grid-row:1;font-size:18px;letter-spacing:.08em;white-space:nowrap}.bk-bar .bk-arv{width:24px;height:24px;margin-right:9px}" +
    ".bk-bar .bk-datas{grid-column:2;grid-row:1;font-size:12.5px;padding:7px 13px 7px 11px;border-radius:8px}" +
    ".bk-f2 .bk-bar .bk-fr-d{display:block!important;grid-column:1;grid-row:2;margin:0 0 0 45px;font-size:14px;letter-spacing:0;text-align:left;white-space:nowrap}.bk-f2 .bk-bar .bk-datas{grid-row:1 / 3}.bk-f2 .bk-bar .bk-nome .bk-arv{width:34px;height:34px;margin:0 11px -24px 0}" +
    ".bk-bar .bk-fr-m{display:none!important}" +
    ".bk-bar .bk-cd{gap:5px}.bk-bar .bk-cd-lbl{font-size:12px;letter-spacing:.06em;margin:0 16px 14px 0}" +
    ".bk-bar .bk-n i{min-width:40px;font-size:20px;padding:7px 4px 6px}.bk-bar .bk-sep{line-height:33px}}";
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 30/11 (Bruno): volta o normal, semana de segunda a domingo, conta até domingo 23h59 BRT (no domingo some a casa de dias).
  // Simular hora: ?bk_t=2026-11-20T23:59:00-03:00 na URL.
  var OFF = 0; try { var q = new URLSearchParams(location.search).get('bk_t'); if (q && !isNaN(Date.parse(q))) OFF = Date.parse(q) - Date.now(); } catch (e) {}
  function agora() { return Date.now() + OFF; }
  function semana() {
    var agoraBrt = new Date(agora() - 3 * 3600e3);
    var dow = (agoraBrt.getUTCDay() + 6) % 7; // 0 = segunda ... 5 = sábado, 6 = domingo
    var hoje = Date.UTC(agoraBrt.getUTCFullYear(), agoraBrt.getUTCMonth(), agoraBrt.getUTCDate());
    var ini = hoje - dow * 864e5;
    var fim = ini + 7 * 864e5; // segunda 00:00 BRT = domingo meia-noite
    return { ultimo: dow === 6, dow: dow, ini: new Date(ini), fimDia: new Date(fim - 864e5), fimMs: fim + 3 * 3600e3 };
  }
  var MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function dm(d) { return d.getUTCDate() + ' ' + MES[d.getUTCMonth()]; }

  var cal = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v2H2V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8z"/></svg>';
  var titHtml = '<div class="bk-tit"><div class="bk-nome">' + icone() + fase().nome + '</div><div class="bk-datas">' + cal + '<span class="bk-datas-txt"></span></div></div>';
  var cdHtml = function (lbl) { return '<div class="bk-cd" aria-live="off">' + (lbl ? '<span class="bk-cd-lbl">termina<br> em</span>' : '') +
    '<div class="bk-n bk-nd">' + GORRO + '<i class="bk-d">0</i><em>dias</em></div><span class="bk-sep bk-sd">:</span>' +
    '<div class="bk-n"><i class="bk-h">00</i><em>horas</em></div><span class="bk-sep">:</span>' +
    '<div class="bk-n"><i class="bk-m">00</i><em>min</em></div><span class="bk-sep">:</span>' +
    '<div class="bk-n"><i class="bk-s">00</i><em>seg</em></div></div>'; };
  if (MODO === 'barra') {
  var bar = document.createElement('div');
  bar.className = 'bk-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', fase().rotulo);
  bar.innerHTML = '<div class="bk-in">' + titHtml.replace('</div><div class="bk-datas">', '</div><div class="bk-frase bk-fr-d"></div><div class="bk-datas">') + cdHtml(true) + '</div><div class="bk-frase bk-fr-m"></div>';
  document.body.insertBefore(bar, document.body.firstChild);
  }

  var feito = '';
  function tick() {
    var w = semana();
    var set = function (c, v, html) { document.querySelectorAll('.' + c).forEach(function (e) { if (html) e.innerHTML = v; else e.textContent = v; }); };
    document.documentElement.classList.toggle('bk-ult', w.ultimo);
    // textos só mudam quando vira a semana ou a fase (inclusive com a página aberta à meia-noite)
    var f = fase(), k = f.cls + w.fimMs;
    if (k !== feito) {
      feito = k;
      ['bk-f1', 'bk-f2'].forEach(function (c) { document.documentElement.classList.toggle(c, c === f.cls); });
      set('bk-nome', icone() + f.nome, true);
      set('bk-datas-txt', dm(w.ini) + ' <i>até</i> ' + dm(w.fimDia), true);
      set('bk-frase', f.frase, true); set('bk-selo-ic', icone(), true); set('bk-selo-txt', f.selo, true);
      if (bar) bar.setAttribute('aria-label', f.rotulo);
      document.querySelectorAll('a[href*="payfast.greenn.com.br"]').forEach(comCupom);
    }
    var r = Math.max(0, w.fimMs - agora()), t = Math.floor(r / 1000);
    var p = function (n) { return ('0' + n).slice(-2); };
    set('bk-d', Math.floor(t / 86400));
    set('bk-h', p(Math.floor(t % 86400 / 3600)));
    set('bk-m', p(Math.floor(t % 3600 / 60)));
    set('bk-s', p(t % 60));
  }

  var selo = MODO === 'preco' ? '<div class="bk-box">' + titHtml + '<div class="bk-frase"></div>' + cdHtml(false) + '</div>' : '<span class="bk-selow">' + GORRO + '<span class="bk-selo">' + '<span class="bk-selo-ic">' + icone() + '</span><span class="bk-selo-txt">' + fase().selo + '</span></span></span>';
  var eco = '';
  // páginas Dream Baby (.preco-valor .de "Por apenas")
  document.querySelectorAll('.preco-valor').forEach(function (b) {
    var de = b.querySelector('.de');
    if (de) de.outerHTML = '<div class="bk-preco">' + selo + '<span class="bk-de">de <s>' + DE + '</s> por apenas ' + eco + '</span></div>';
  });
  // Guia (.price-card .price-de já diz "de R$ 97 por")
  document.querySelectorAll('.price-card').forEach(function (b) {
    if (b.querySelector('.bk-selo')) return;
    var alvo = b.querySelector('.price-de');
    var box = document.createElement('div'); box.className = 'bk-preco'; box.innerHTML = selo;
    b.insertBefore(box, alvo || b.firstChild);
    
  });

  // Manual do Recém-Nascido (.mrn-dealbox): selo + 'de R$ 697 por apenas' + etiqueta do desconto
  document.querySelectorAll('.mrn-dealbox').forEach(function (b) {
    if (b.querySelector('.bk-preco')) return;
    var por = b.querySelector('.mrn-por'); if (por) por.remove();
    var box = document.createElement('div'); box.className = 'bk-preco';
    box.innerHTML = selo + '<span class="bk-de">de <s>' + DE + '</s> por apenas' + (window.BK_ECO ? ' <span class="bk-eco">' + window.BK_ECO + '</span>' : '') + '</span>';
    b.insertBefore(box, b.firstChild);
  });

  tick(); setInterval(tick, 1000);

  // cupom aplicado direto no checkout (parâmetro ?cupom= do payfast)
  function comCupom(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('payfast.greenn.com.br') < 0) return;
    // cupom de campanha que já está no link vira o da fase atual; qualquer outro cupom fica como está
    var n = h.replace(/([?&]cupom=)(NATAL30|NATALESPECIAL|ANONOVO30|ANONOVOESPECIAL|ESPECIAL2026|VALOR2026)(?=&|#|$)/, function (m, p) { return p + cupom(); });
    if (!/[?&]cupom=/.test(n)) n += (n.indexOf('?') < 0 ? '?' : '&') + 'cupom=' + cupom();
    if (n !== h) a.setAttribute('href', n);
  }
  document.querySelectorAll('a[href*="payfast.greenn.com.br"]').forEach(comCupom);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="payfast.greenn.com.br"]');
    if (a) comCupom(a);
  }, true);
})();
