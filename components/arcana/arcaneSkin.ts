/**
 * Identidade visual do Cronógrafo aplicada ao Calendário Arcano.
 * Camada de estilo por cima das classes originais (escopo .arc-skin), sem mexer nos cálculos.
 * Fundo #040004, cartões #0a070c, linhas finas #221d27, Cormorant nos títulos,
 * DM Sans na interface, DM Mono nos números e a linha espectral como destaque.
 */
export const ARCANE_SKIN = `
.arc-skin{
  --a-bg:#040004; --a-card:#0a070c; --a-card2:#0f0b12; --a-line:#221d27; --a-line2:#2a2430; --a-line3:#3a3340;
  --a-fg:#EDE9E3; --a-hi:#FAF6EE; --a-mut:#B9B4BE; --a-dim:#8a8590; --a-faint:#6f6a76;
  --a-spec:linear-gradient(90deg,#B0215A,#EF4444 12%,#FB923C 26%,#FACC15 42%,#4ADE80 60%,#22D3EE 78%,#4870FF);
  background:var(--a-bg); color:var(--a-fg);
  font-family:'DM Sans',system-ui,sans-serif;
}
.arc-skin .font-sans{font-family:'DM Sans',system-ui,sans-serif}
.arc-skin .font-playfair{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:500!important;letter-spacing:0}
.arc-skin .font-black{font-weight:600}

/* Fundos */
.arc-skin .bg-black,.arc-skin .bg-zinc-950{background-color:var(--a-bg)}
.arc-skin .bg-zinc-900,.arc-skin .bg-zinc-900\\/90,.arc-skin .bg-zinc-900\\/80,.arc-skin .bg-zinc-900\\/70{background-color:var(--a-card)}
.arc-skin .bg-zinc-900\\/40{background-color:rgba(10,7,12,.6)}
.arc-skin .bg-zinc-800,.arc-skin .bg-zinc-700{background-color:#17121b}
.arc-skin .hover\\:bg-zinc-900:hover,.arc-skin .hover\\:bg-zinc-800:hover,.arc-skin .hover\\:bg-zinc-700:hover{background-color:#1c1720}

/* Linhas finas */
.arc-skin .border-zinc-900,.arc-skin .border-zinc-900\\/80,.arc-skin .border-zinc-800,.arc-skin .border-zinc-800\\/80{border-color:var(--a-line)}
.arc-skin .border-zinc-700,.arc-skin .border-zinc-600{border-color:var(--a-line2)}
.arc-skin .hover\\:border-zinc-600:hover{border-color:var(--a-line3)}

/* Texto */
.arc-skin .text-white,.arc-skin .text-zinc-100{color:var(--a-hi)}
.arc-skin .text-zinc-200,.arc-skin .text-zinc-300{color:var(--a-fg)}
.arc-skin .text-zinc-400{color:var(--a-mut)}
.arc-skin .text-zinc-500{color:var(--a-dim)}
.arc-skin .text-zinc-700{color:var(--a-faint)}
.arc-skin .placeholder-zinc-500::placeholder{color:var(--a-faint)}

/* O âmbar vira o destaque claro do Cronógrafo */
.arc-skin .text-amber-200,.arc-skin .text-amber-300,.arc-skin .text-amber-400{color:var(--a-hi)}
.arc-skin .text-amber-500\\/50{color:var(--a-dim)}
.arc-skin .hover\\:text-amber-300:hover,.arc-skin .hover\\:text-amber-400:hover{color:#fff}
.arc-skin .border-amber-400,.arc-skin .border-amber-500\\/60,.arc-skin .border-amber-500\\/50{border-color:var(--a-fg)}
.arc-skin .border-amber-500\\/40,.arc-skin .border-amber-500\\/30,.arc-skin .border-amber-500\\/20{border-color:var(--a-line3)}
.arc-skin .hover\\:border-amber-400:hover,.arc-skin .hover\\:border-amber-500\\/60:hover,.arc-skin .hover\\:border-amber-500\\/50:hover,.arc-skin .hover\\:border-amber-500\\/40:hover,.arc-skin .focus\\:border-amber-400:focus{border-color:var(--a-fg)}
.arc-skin .bg-amber-500,.arc-skin .bg-amber-400{background-color:var(--a-fg);color:var(--a-bg)}
.arc-skin .bg-amber-500.text-black,.arc-skin .bg-amber-500 *{color:var(--a-bg)}
.arc-skin .hover\\:bg-amber-400:hover{background-color:#fff}
.arc-skin .bg-amber-500\\/10,.arc-skin .bg-amber-500\\/25{background-color:rgba(237,233,227,.08)}
.arc-skin .hover\\:bg-amber-500\\/40:hover{background-color:rgba(237,233,227,.16)}
.arc-skin .ring-amber-400,.arc-skin .ring-amber-400\\/80,.arc-skin .ring-amber-300\\/40{--tw-ring-color:rgba(237,233,227,.7)}
.arc-skin .hover\\:shadow-amber-500\\/10:hover{--tw-shadow-color:rgba(0,0,0,.4)}
.arc-skin .selection\\:bg-amber-500 ::selection,.arc-skin ::selection{background:rgba(237,233,227,.25);color:#fff}
/* Degradês âmbar (barra da jornada, botão + Novo) */
.arc-skin .from-amber-500,.arc-skin .from-amber-400{--tw-gradient-from:var(--a-fg)!important;--tw-gradient-to:var(--a-fg)!important;--tw-gradient-stops:var(--a-fg),var(--a-fg)!important;color:var(--a-bg)}
.arc-skin .bg-gradient-to-r.from-amber-500.to-yellow-600,.arc-skin .bg-gradient-to-r.from-amber-500.to-yellow-400{color:var(--a-bg)}
.arc-skin .shadow-lg,.arc-skin .shadow-xl,.arc-skin .shadow-2xl{box-shadow:0 18px 40px -16px rgba(0,0,0,.8)}

/* Números em DM Mono */
.arc-skin input[type=date],.arc-skin .tabular-nums{font-family:'DM Mono',ui-monospace,monospace}
.arc-skin input{color-scheme:dark}

/* Cabeçalho: logo + título em Cormorant, linha espectral embaixo */
.arc-skin header{position:relative;background:var(--a-bg)!important;border-bottom-color:transparent!important}
.arc-skin header::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--a-spec);opacity:.75}
.arc-skin .arc-brand{display:flex;align-items:center;gap:10px}
.arc-skin .arc-brand img{width:26px;height:26px;display:block}
.arc-skin .arc-brand .arc-title{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:500;font-size:24px;line-height:1;color:var(--a-hi)}
.arc-skin .arc-brand .arc-sub{display:block;font-family:'DM Sans',sans-serif;font-style:normal;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--a-faint);margin-top:3px}
.arc-skin footer{background:var(--a-bg)!important;border-top-color:var(--a-line)!important;color:var(--a-faint)!important}

/* Cantos e botões no padrão do app */
.arc-skin .rounded-xl,.arc-skin .rounded-2xl{border-radius:18px}
.arc-skin .rounded-lg{border-radius:12px}
.arc-skin button:focus-visible,.arc-skin input:focus-visible,.arc-skin select:focus-visible{outline:2px solid var(--a-fg);outline-offset:2px}

/* Cartas ocupando o bloco inteiro, sem tremer */
/* tamanho fixo pela largura da coluna: as quatro cartas sempre iguais, sem pular ao trocar a data */
.arc-skin .arc-cardfill{position:relative;flex:1 1 0;min-height:180px;width:100%;container-type:size;display:flex;align-items:center;justify-content:center}
.arc-skin .arc-cardbox{position:relative;width:min(100cqw,calc(100cqh * 2 / 3.3));aspect-ratio:2/3.3;border-radius:14px;overflow:hidden;border:1px solid var(--a-line2);background:#000;box-shadow:0 18px 40px -16px rgba(0,0,0,.8)}
.arc-skin .arc-cardfill:hover .arc-cardbox{border-color:var(--a-fg)}
.arc-skin .arc-desc{flex:0 1 auto;min-height:0;overflow-y:auto;scrollbar-width:thin}
.arc-skin .arc-cardfill img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;transform:none!important;transition:none!important;backface-visibility:hidden}

/* Mesa no celular: navegação enxuta + linha fina da jornada (até 2,5px, pontas infinitas) */
.arc-skin .arc-mesa-nav{flex:none;margin:-4px -4px 6px}
.arc-skin .arc-mesa-nav .adn{background:none;border:0;padding:0 2px}
.arc-skin .arc-mesa-nav .adn-s{border:0;color:var(--a-mut)}
.arc-skin .arc-mesa-nav .adn-mid{border:0;background:none}
.arc-skin .arc-mesa-nav .adn-cal{border-right:0}
.arc-skin .arc-mesa-nav .adn-date .v{font:600 20px/1 'Cormorant Infant','Cormorant Garamond',Georgia,serif}
.arc-skin .arc-tline{position:relative;height:16px;margin:2px 14px 0}
.arc-skin .arc-tline .tr,.arc-skin .arc-tline .fi{position:absolute;left:0;top:7px;height:2.5px;border-radius:2px}
.arc-skin .arc-tline .tr{right:0;background:linear-gradient(90deg,transparent,var(--a-line2) 12%,var(--a-line2) 88%,transparent)}
.arc-skin .arc-tline .fi{background:linear-gradient(90deg,transparent,#B0215A 6%,#EF4444,#FB923C,#FACC15,#4ADE80,#22D3EE,#8B5CF6)}
.arc-skin .arc-tline .st{position:absolute;top:8px;width:15px;height:15px;transform:translate(-50%,-50%);color:#FAF6EE;filter:drop-shadow(0 0 4px rgba(250,246,238,.7))}
@media (max-width:639px){.arc-skin .arc-title{font-size:20px!important}.arc-skin .arc-sub{display:none!important}}

/* Início no computador: tudo legível numa chamada de vídeo */
.arc-skin .arc-person-thumb{width:40px;height:62px;border-radius:7px;overflow:hidden;border:1px solid var(--a-line2);background:#000}
.arc-skin .arc-person-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.arc-skin .arc-person-pick #btn-consulentes-list-toggle{height:46px;padding:0 16px;border-radius:999px;font-size:17px;gap:10px}
.arc-skin .arc-person-pick #btn-consulentes-list-toggle span{max-width:260px!important;font-weight:600}
.arc-skin .arc-person-stats{display:flex;flex-wrap:wrap;gap:6px 22px;margin:0 0 0 4px;min-width:0}
.arc-skin .arc-person-stats dt{font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--a-dim);font-weight:600;margin-bottom:3px;white-space:nowrap}
.arc-skin .arc-person-stats dd{margin:0;font-size:17px;font-weight:500;color:var(--a-hi);white-space:nowrap}
.arc-skin .arc-person-stats dd.mono{font-family:'DM Mono',ui-monospace,monospace;font-size:17px}
.arc-skin .arc-person-stats .arc-roman{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:22px;margin-right:3px}
.arc-skin .arc-person .arc-novo-round{width:46px;height:46px;padding:0;border-radius:50%;justify-content:center;flex:none}
.arc-skin .arc-jtop{display:flex;align-items:center;gap:14px;min-width:0}
.arc-skin .arc-jnums{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:12px}
.arc-skin .arc-jnav{flex:none;min-width:0}
.arc-skin .arc-jbarrow{display:flex;align-items:center;gap:12px;margin-top:12px}
.arc-skin .arc-jbarrow .arc-jbar{flex:1 1 auto}
@media (max-width:639px){.arc-skin .arc-jtop{flex-direction:column;align-items:stretch;gap:10px}.arc-skin .arc-jnav{width:100%}}
.arc-skin .arc-jbig{display:flex;align-items:center;gap:8px;flex:none}
.arc-skin .arc-jbig.r{flex-direction:row-reverse;text-align:right}
.arc-skin .arc-jbig b{font-family:'DM Mono',ui-monospace,monospace;font-weight:500;font-size:34px;line-height:1;color:var(--a-hi)}
.arc-skin .arc-jbig span{font-size:9.5px;letter-spacing:.1em;line-height:1.35;text-transform:uppercase;color:var(--a-dim);font-weight:600}
.arc-skin .arc-jbar{height:12px;background:var(--a-line2);clip-path:polygon(0 50%,10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%)}
.arc-skin .arc-jbar i{display:block;height:100%;background:var(--a-spec);clip-path:polygon(0 50%,10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%)}
.arc-skin .arc-jpct{align-self:center;font-family:'DM Mono',ui-monospace,monospace;font-size:14px;color:var(--a-mut)}
@media (max-width:639px){.arc-skin .arc-jbig b{font-size:24px}.arc-skin .arc-jbig span{font-size:8.5px}.arc-skin .arc-jrow{gap:10px}.arc-skin .arc-person-pick #btn-consulentes-list-toggle{height:40px;font-size:14px}.arc-skin .arc-person-stats dd,.arc-skin .arc-person-stats dd.mono{font-size:14px}}
@media (min-width:640px){
  .arc-skin .arc-pillar{padding:14px}
  .arc-skin .arc-pillar > div:first-child span:first-child{font-size:11px;letter-spacing:.14em}
  .arc-skin .arc-pillar > div:first-child span.truncate{font-size:16px;max-width:170px}
  .arc-skin .arc-pillar .arc-desc{font-size:14px}
  .arc-skin .arc-pillar .arc-desc > div:first-child{font-size:13px;gap:3px 9px}
  .arc-skin .arc-pillar .arc-desc .italic{font-size:14.5px;line-height:1.5}
}
.arc-skin .arc-novo{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 14px;border-radius:999px;border:1px solid var(--a-fg);background:var(--a-fg);color:var(--a-bg);font:600 11px 'DM Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
.arc-skin .arc-novo:hover{background:#fff}

/* Painel de palavras-chave estável */
.arc-skin .arc-desc,.arc-skin .arc-desc *{transition:none!important;animation:none!important}

/* Sem brilho âmbar */
.arc-skin [class*="shadow-[0_0_"]{box-shadow:none!important}

/* Barra de progresso da jornada na linha espectral */
.arc-skin .arc-progress{background:var(--a-spec)!important}

/* Celular: nada rola de lado */
@media (max-width:639px){
  .arc-skin{overflow-x:hidden;overscroll-behavior-x:none;max-width:100vw}
  .arc-skin .overflow-y-auto,.arc-skin .overflow-auto{overflow-x:hidden}
  .arc-skin .arc-leftdock{height:auto}
  .arc-skin .arc-tabbody{overflow-y:auto;overflow-x:hidden;flex:none;min-height:auto}
  .arc-skin header::after{display:none}
  .arc-skin .arc-tabs{display:none!important}
}
.arc-skin .arc-hamb{display:flex;align-items:center;gap:7px;height:42px;padding:0 14px 0 12px;border-radius:999px;border:1px solid var(--a-line2);background:var(--a-card);color:var(--a-fg);font:600 11px 'DM Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase}
.arc-skin .arc-hamb-scrim{position:fixed;inset:0;z-index:59;background:rgba(4,0,4,.55)}
.arc-skin .arc-hamb-menu{position:absolute;top:calc(100% + 8px);right:0;z-index:60;min-width:210px;display:flex;flex-direction:column;padding:6px;border:1px solid #3A3440;border-radius:16px;background:var(--a-card);box-shadow:0 18px 40px -16px rgba(0,0,0,.8)}
.arc-skin .arc-hamb-menu button{height:44px;padding:0 14px;border-radius:10px;border:0;background:none;color:var(--a-mut);text-align:left;font:500 14px 'DM Sans',sans-serif}
.arc-skin .arc-hamb-menu button.on{background:var(--a-fg);color:var(--a-bg);font-weight:600}
`;
