var M={"ruvy-avatar":{src:"./a/c/1/f/2/0/8/b/d/4/c3e75b10.svg",alt:"\u30EB\u30F4\u30A3\u30FC"}},A=[{id:"prologue",category:"world",title:"\u672A\u89B3\u6E2C\u306E\u4E16\u754C"},{id:"planetary-survey",category:"world",title:"PLANETARY SURVEYOR"},{id:"academy",category:"world",title:"ACADEMY"},{id:"previous-world",category:"world",title:"PREVIOUS WORLD"},{id:"akatoki",category:"characters",title:"AKATOKI",groups:["KANATO","ACADEMY"],labels:["lead"]},{id:"ruvy",category:"characters",title:"RUVY",groups:["KANATO","ACADEMY"],labels:["lead"]},{id:"veridian",category:"world",title:"VERIDIAN"},{id:"v-frame",category:"equipment",title:"V-FRAME"},{id:"veil",category:"equipment",title:"VEIL"},{id:"vista",category:"equipment",title:"VISTA"}],P=[],j={prologue:"./a/b/8/2/6/d/f/1/c/8/b91c9b5e.json","planetary-survey":"./a/8/f/e/4/2/d/0/e/f/bef94490.json",academy:"./a/2/9/6/f/b/5/e/6/5/70d37e29.json","previous-world":"./a/d/1/2/2/c/4/8/b/a/a642157d.json",akatoki:"./a/0/2/a/5/9/3/c/0/e/d1c6c7b6.json",ruvy:"./a/5/8/a/5/b/5/a/d/5/fb9c2e24.json",veridian:"./a/8/c/b/0/d/1/e/b/2/6da8f190.json","v-frame":"./a/9/4/2/6/0/1/5/2/9/5b0c59a2.json",veil:"./a/6/e/4/3/d/f/d/f/1/27ea5880.json",vista:"./a/3/e/a/1/d/8/a/f/f/a877bcd9.json"};var y={level:()=>0},g=document.querySelector("#screen"),B=document.querySelector("#parent-link"),K=document.querySelector("#access-level"),Q="https://kakuyomu.jp/works/11054822664931823071",J=matchMedia("(prefers-reduced-motion: reduce)").matches,X=[{id:"world",label:"WORLD",icon:"world",route:"group/world"},{id:"characters",label:"CHARACTERS",icon:"identity",route:"characters"},{id:"story",label:"STORY",icon:"memo",route:"group/story"}],L={world:{title:"WORLD",parent:"archive",icon:"world",entries:[{title:"PREVIOUS WORLD",subtitle:"\u8EE2\u751F\u524D\u306E\u4E16\u754C",route:"group/previous-world"}]},"previous-world":{title:"PREVIOUS WORLD",subtitle:"\u8EE2\u751F\u524D\u306E\u4E16\u754C",parent:"group/world",icon:"world",overviewRecord:"previous-world",entries:["veridian","planetary-survey",{title:"V-FRAME",subtitle:"\u88C5\u5099",route:"record/v-frame"}]},"new-world":{title:"CURRENT WORLD",subtitle:"\u8EE2\u751F\u5F8C\u306E\u4E16\u754C",parent:"group/world",icon:"world",minLevel:1,overview:"\u9B54\u6CD5\u304C\u4EBA\u3005\u306E\u66AE\u3089\u3057\u306B\u6839\u3065\u304D\u3001\u738B\u56FD\u3084\u81EA\u6CBB\u9818\u304C\u5B58\u5728\u3059\u308B\u4E16\u754C\u3002\u30A2\u30AB\u30C8\u30AD\u306B\u3068\u3063\u3066\u306F\u3001\u8EAB\u8FD1\u306A\u751F\u6D3B\u304B\u3089\u81EA\u7136\u306E\u6CD5\u5247\u307E\u3067\u672A\u77E5\u306E\u3053\u3068\u3070\u304B\u308A\u3002\u571F\u5730\u3084\u4EBA\u3005\u3001\u9B54\u6CD5\u306E\u4ED5\u7D44\u307F\u3092\u77E5\u308B\u3053\u3068\u304C\u3001\u65B0\u305F\u306A\u4E16\u754C\u3092\u7406\u89E3\u3059\u308B\u624B\u639B\u304B\u308A\u306B\u306A\u308B\u3002",entries:["kanato","magic",{title:"CREATURES",subtitle:"\u9B54\u7269",route:"creatures"}]},regions:{title:"REGIONS",subtitle:"\u5730\u57DF",parent:"group/new-world",icon:"world",minLevel:1,overview:"\u738B\u56FD\u3084\u90FD\u5E02\u3001\u753A\u3084\u96C6\u843D\u306A\u3069\u3001\u4EBA\u3005\u304C\u66AE\u3089\u3059\u5834\u6240\u3092\u307E\u3068\u3081\u305F\u89B3\u6E2C\u8A18\u9332\u3002\u571F\u5730\u3054\u3068\u306E\u6B74\u53F2\u3084\u6587\u5316\u3001\u5730\u7406\u7684\u306A\u7279\u5FB4\u3092\u6574\u7406\u3057\u3001\u30A2\u30AB\u30C8\u30AD\u304C\u8A2A\u308C\u305F\u5730\u57DF\u3068\u305D\u306E\u5468\u8FBA\u3092\u305F\u3069\u308B\u3002",entries:["kingdom","kanato"]},story:{title:"STORY",parent:"archive",icon:"memo",entries:["prologue","academy"]},characters:{title:"CHARACTERS",parent:"archive",icon:"identity",entries:A.filter(({category:e})=>e==="characters").map(({id:e})=>e)},creatures:{title:"CREATURES",parent:"group/new-world",icon:"life",minLevel:1,overview:"\u751F\u7269\u3068\u9B54\u7269\u306E\u89B3\u6E2C\u8A18\u9332\u3002",entries:["kanato-creature"]}},ee={world:"world",characters:"identity",equipment:"equipment",creatures:"life",magic:"energy"},Z=[["lead","\u4E3B\u8981\u4EBA\u7269"],["kanato","\u30AB\u30CA\u30C8"],["students","\u5B66\u8853\u9662\u751F"],["faculty","\u6559\u54E1"]],S={veridian:"\u30F4\u30A7\u30EA\u30C7\u30A3\u30A2\u30F3","planetary-survey":"\u60D1\u661F\u8ABF\u67FB\u54E1",continent:"\u30BB\u30EC\u30C7\u30A3\u30A2\u5927\u9678",kingdom:"\u30AA\u30EB\u30F4\u30A7\u30FC\u30CC\u738B\u56FD",roan:"\u738B\u90FD\u30ED\u30A2\u30F3","elnoa-academy":"\u30A8\u30EB\u30CE\u30EF\u5B66\u8853\u9662",kanato:"\u30AB\u30CA\u30C8",magic:"\u9B54\u6CD5",academy:"\u5B66\u8853\u9662\u7DE8",akatoki:"\u30A2\u30AB\u30C8\u30AD",ruvy:"\u30EB\u30F4\u30A3\u30FC","v-frame":"\u88C5\u5099",veil:"\u9632\u8B77\u30E6\u30CB\u30C3\u30C8",vista:"\u89B3\u6E2C\u62E1\u5F35\u30E6\u30CB\u30C3\u30C8",vex:"\u5371\u967A\u751F\u7269\u6483\u9000\u30E6\u30CB\u30C3\u30C8",bern:"\u30D9\u30EB\u30F3",marta:"\u30DE\u30EB\u30BF",kyle:"\u30AB\u30A4\u30EB",glen:"\u30B0\u30EC\u30F3",nora:"\u30CE\u30FC\u30E9",yuan:"\u30E6\u30A2\u30F3",milia:"\u30DF\u30EA\u30A2",valdis:"\u30F4\u30A1\u30EB\u30C7\u30A3\u30B9",rinnet:"\u30EA\u30CD\u30C3\u30C8",emil:"\u30A8\u30DF\u30EB",liesel:"\u30EA\u30FC\u30BC\u30EB","kanato-creature":"\u30AB\u30CA\u30C8\u306E\u9B54\u7269",finn:"\u30D5\u30A3\u30F3",roland:"\u30ED\u30E9\u30F3",adelia:"\u30A2\u30C7\u30EA\u30A2",clarice:"\u30AF\u30E9\u30EA\u30B9",edgar:"\u30A8\u30C9\u30AC\u30FC",hugo:"\u30D2\u30E5\u30FC\u30B4",vera:"\u30F4\u30A7\u30E9","previous-world":"\u8EE2\u751F\u524D"},z={prologue:"group/story",academy:"group/story","previous-world":"group/previous-world",veridian:"group/previous-world","planetary-survey":"group/previous-world",continent:"group/new-world",kingdom:"group/new-world",kanato:"group/new-world",roan:"record/kingdom","elnoa-academy":"record/kingdom",magic:"group/new-world","v-frame":"group/previous-world",veil:"record/v-frame",vista:"record/v-frame",vex:"record/v-frame",akatoki:"characters",ruvy:"characters","kanato-creature":"creatures"},q={world:'<circle cx="24" cy="24" r="17"/><ellipse cx="24" cy="24" rx="8" ry="17"/><path d="M7 24h34M11 14c8 6 18 6 26 0M11 34c8-6 18-6 26 0"/>',person:'<circle cx="24" cy="16" r="8"/><path d="M8 41c0-10 7-15 16-15s16 5 16 15M16 9l-3-3m19 3 3-3"/>',equipment:'<path d="M24 5 41 15v19L24 44 7 34V15L24 5Z M24 5v19M7 15l17 9 17-9M24 24v20"/>',life:'<path d="M12 7c25 4 1 24 24 34M36 7c-25 4-1 24-24 34M15 13h18M17 21h14M17 29h14M15 36h18"/>',energy:'<path d="m27 5-18 23h14l-3 15 19-25H25L27 5Z"/>',memo:'<path d="M12 11h24v26H12zM17 17h14M17 23h14M17 29h8"/>',identity:'<circle cx="24" cy="24" r="14"/><path d="M24 5v8m0 22v8M5 24h8m22 0h8M16 24h4l2-5 3 10 2-5h5"/>'},E,w=0;function i(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function te(e,t=""){return`<svg class="glyph ${t}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${q[e]||q.memo}</svg>`}function ae(e="home"){return`<svg class="crystal-core crystal-core-${e}" viewBox="0 0 280 300" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="core-edge-${e}" x1=".12" y1="0" x2=".87" y2="1"><stop stop-color="#d7fff4"/><stop offset=".43" stop-color="#7ee7cc"/><stop offset="1" stop-color="#2b817e"/></linearGradient>
      <linearGradient id="core-shade-${e}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#adffe7" stop-opacity=".17"/><stop offset="1" stop-color="#25a390" stop-opacity=".016"/></linearGradient>
      <radialGradient id="core-bloom-${e}"><stop stop-color="#7af4d1" stop-opacity=".23"/><stop offset="1" stop-color="#7af4d1" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="140" cy="149" rx="137" ry="143" fill="url(#core-bloom-${e})"/>
    <g class="crystal-float">
      <path d="M140 27 244 85v128L140 273 36 213V85L140 27Z" fill="url(#core-shade-${e})" stroke="url(#core-edge-${e})" stroke-width="1.7"/>
      <path d="m140 27 0 246M36 85l104 64 104-64M36 213l104-64 104 64" stroke="url(#core-edge-${e})" stroke-width="1.35" opacity=".9"/>
      <path d="m140 27 104 58v128l-104-64z" fill="#7ce1c5" opacity=".045"/>
      <path d="m140 27-104 58v128l104-64z" fill="#b0fae0" opacity=".07"/>
      <path d="m140 149 104 64-104 60" stroke="#84e6cd" opacity=".45"/>
      <path d="M140 27 36 85m104-58 104 58" stroke="#d3fff0" opacity=".5"/>
      <circle cx="140" cy="149" r="4" fill="#dcfff7"/>
    </g>
  </svg>`}function re(){return'<div class="orbits" aria-hidden="true"><i class="orbit orbit-one"></i><i class="orbit orbit-two"></i><i class="orbit orbit-three"></i><i class="orbit-scan"></i></div>'}function x(){return'<div class="stage-corner corner-tl"></div><div class="stage-corner corner-tr"></div><div class="stage-corner corner-bl"></div><div class="stage-corner corner-br"></div>'}function se(){g.innerHTML=`<section class="spatial home-view" aria-label="BERYL \u30E1\u30A4\u30F3\u30E1\u30CB\u30E5\u30FC">
    ${x()}
    <div class="home-stage">
      ${re()}
      <div class="core-home">
        <div class="core-echo"></div>
        ${ae()}
      </div>
      <div class="node-network" aria-label="\u30E2\u30B8\u30E5\u30FC\u30EB">
        ${X.map((e,t)=>`<a class="module module-${t+1}" href="#${e.route}" aria-label="${e.label}" title="${e.label}">
          <span class="module-target"><span class="module-glow"></span>${te(e.icon)}</span>
          <span class="module-label">${e.label}</span>
        </a>`).join("")}
      </div>
    </div>
  </section>`}function O(e=[]){return e.flatMap(t=>{let r=A.find(o=>o.id===t);if(!r)return[];let s=y.level(t);if(s<(r.minLevel??0))return[];let a=r.labels?.filter(o=>o!=="lead"||s>=(r.leadLevel??0));return[{title:r.title,subtitle:S[t]??"",route:`record/${t}`,labels:a}]})}function I(e,t=!1){return`<nav class="signal-menu${t?" signal-menu-timeline":""}" aria-label="\u8A73\u7D30\u30C7\u30FC\u30BF\u3078\u306E\u30EA\u30F3\u30AF">
    ${e.map((r,s)=>`<a class="signal-link" href="#${i(r.route)}" style="--entry:${s}">
      <span class="signal-track" aria-hidden="true"></span>
      <span class="signal-name"><span>${i(r.title)}</span>${r.subtitle?`<small>${i(r.subtitle)}</small>`:""}</span>
      <span class="signal-target" aria-hidden="true"><i></i><svg viewBox="0 0 42 14"><path d="M1 7h34m-6-5 6 5-6 5"/><path d="M7 3v8m5-6v4m5-6v8"/></svg></span>
    </a>`).join("")}
  </nav>`}function Y(e,t){let r=e.entries.flatMap(l=>typeof l=="string"?O([l]):[l]),s=e===L.characters?Z.filter(([l])=>r.some(n=>n.labels?.includes(l))):[],a=s.some(([l])=>l===t)?t:"",o=a?r.filter(l=>l.labels.includes(a)).map(l=>({...l,route:`${l.route}?label=${a}`})):r,u=!!(e.overviewRecord||e.overview);g.innerHTML=`<section class="spatial database-view group-view" aria-label="${i(e.title)}">
    ${x()}
    <div class="archive-content">
      <header class="database-header">
        <h1>${i(e.title)}</h1>
        ${e.subtitle?`<p class="jp-subtitle">${i(e.subtitle)}</p>`:""}
      </header>
      ${u?`<div class="overview-layout">
        <div class="data-visual" role="img" aria-label="${i(e.title)} \u306E\u8B58\u5225\u56F3">${G(e.icon,"category")}</div>
        <section class="overview-panel"><span class="data-label">OVERVIEW</span><p>${i(e.overviewText||e.overview||"\u89B3\u6E2C\u30C7\u30FC\u30BF\u306F\u6E96\u5099\u4E2D\u3067\u3059\u3002")}</p></section>
      </div>`:`<div class="group-intro">
        <div class="data-visual group-visual" role="img" aria-label="${i(e.title)} \u306E\u8B58\u5225\u56F3">${G(e.icon,"category")}</div>
      </div>`}
      ${s.length?`<nav class="character-filters" aria-label="\u4EBA\u7269\u306E\u7D5E\u308A\u8FBC\u307F">
        ${[["","\u3059\u3079\u3066"],...s].map(([l,n])=>`<a href="#characters${l?"/"+l:""}"
          ${l===a?'aria-current="page"':""}>${n}</a>`).join("")}
      </nav>`:""}
      ${I(o,e.timeline)}
    </div>
  </section>`}function G(e,t="record"){let r=`viz-${t}`,s=`<svg class="hologram hologram-${e}" viewBox="0 0 460 480" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="${r}-glow"><stop stop-color="#5ae5c9" stop-opacity=".26"/><stop offset="1" stop-color="#5ae5c9" stop-opacity="0"/></radialGradient>
    <linearGradient id="${r}-stroke" x1=".2" y1="0" x2=".85" y2="1"><stop stop-color="#c5fff0"/><stop offset=".5" stop-color="#65cdb8"/><stop offset="1" stop-color="#257b7a"/></linearGradient>
    <clipPath id="${r}-sphere"><circle cx="230" cy="239" r="125"/></clipPath></defs>
    <ellipse cx="230" cy="239" rx="211" ry="213" fill="url(#${r}-glow)"/>
    <g class="holo-rings" stroke="#88ead0" stroke-opacity=".16"><ellipse cx="230" cy="260" rx="193" ry="51"/><ellipse cx="230" cy="260" rx="175" ry="76" transform="rotate(-33 230 260)"/><circle cx="230" cy="239" r="168" stroke-dasharray="3 13"/></g>`,a="";return e==="world"?a=`<g class="holo-object" stroke="url(#${r}-stroke)" stroke-width="1.4">
      <circle cx="230" cy="239" r="125" fill="#3fd4b6" fill-opacity=".037"/>
      <g clip-path="url(#${r}-sphere)"><ellipse cx="230" cy="239" rx="57" ry="125"/><ellipse cx="230" cy="239" rx="102" ry="125"/><path d="M105 239h250M117 190h226M117 288h226M140 151h180M140 327h180"/><path d="M230 114v250"/></g>
      <path d="M135 145q-30 95 38 155 40 38 67 51" opacity=".16" stroke-width="10"/>
      <circle cx="230" cy="239" r="125" stroke-width="2.1"/>
    </g>`:e==="identity"||e==="memo"?a=`<g class="holo-object" stroke="url(#${r}-stroke)" stroke-width=".4" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(38 47) scale(8)">${q[e]}</g>
    </g>`:e==="equipment"||e==="archive"?a=`<g class="holo-object" stroke="url(#${r}-stroke)" stroke-width="1.8" stroke-linejoin="round">
      <path d="M230 88 354 167v147L230 390 106 314V167L230 88Z" fill="#66eac5" fill-opacity=".054"/>
      <path d="M230 88v151m0 0v151M106 167l124 72 124-72M106 314l124-75 124 75"/>
      <path d="m230 124 89 58v113l-89 55-89-55V182l89-58Z" opacity=".3"/><path d="m141 182 89 56 89-56" opacity=".3"/>
      <circle cx="230" cy="239" r="7" fill="#a0fff1" stroke="none"/>
    </g>`:e==="energy"?a=`<g class="holo-object" stroke="url(#${r}-stroke)" stroke-width="1.8">
      <circle cx="230" cy="239" r="112" stroke-dasharray="6 9"/><ellipse cx="230" cy="239" rx="66" ry="151" transform="rotate(32 230 239)"/><ellipse cx="230" cy="239" rx="66" ry="151" transform="rotate(-32 230 239)"/>
      <path d="m238 103-95 153h78l-14 122 110-173h-82l3-102Z" fill="#53debe" fill-opacity=".085"/>
      <path d="M230 102v-28m0 330v-28M95 239H65m330 0h-30" stroke-opacity=".45"/>
    </g>`:a=`<g class="holo-object" stroke="url(#${r}-stroke)" stroke-width="1.6" stroke-linejoin="round">
      <path d="M230 96 302 145 342 231 301 335 230 384 150 331 112 237 150 141Z" fill="#64cdb6" fill-opacity=".046"/>
      <path d="M230 96 218 164 302 145 265 226 342 231 265 226 301 335 210 298 230 384 210 298 150 331 181 233 112 237 181 233 150 141 218 164 181 233 265 226 218 164 210 298"/>
      <circle cx="218" cy="164" r="5" fill="#adffea"/><circle cx="265" cy="226" r="5" fill="#adffea"/>
    </g>`,`${s}${a}<g class="holo-crosshair" stroke="#a9ffe5" stroke-opacity=".48" stroke-width="1"><path d="M51 239h22M387 239h22M230 62v20M230 398v20"/><circle cx="230" cy="239" r="176" stroke-opacity=".13"/></g></svg>`}function V(){return`<p class="readout-restricted">\u30A2\u30AF\u30BB\u30B9\u30EC\u30D9\u30EB\u304C\u4E0D\u8DB3\u3057\u3066\u3044\u307E\u3059</p>
    <div class="readout-restricted-actions"><a href="${Q}" target="_blank" rel="noopener noreferrer">READ STORY \u2197</a></div>`}function _(e){let{src:t}=M[e];return e==="ruvy-avatar"?`${t}?v=6c9a77b6c19e`:t}function T(e){let t=Object.hasOwn(M,e)?M[e]:null;return t?`<img src="${i(_(e))}" alt="${i(t.alt)}" loading="lazy" decoding="async">`:""}function C(e,t=0){let r=e.text?`<p class="readout-copy">${i(e.text)}</p>`:"",s=e.items??[],a="";if(e.type==="links")return I(O(e.records));if(e.type==="modules")return`<dl class="record-diagram">${s.map(({label:o,text:u,level:l})=>l>t?`<div><dt>L${l} / ADDITIONAL DATA</dt><dd>${V()}</dd></div>`:`<div><dt>${i(o)}</dt><dd>${i(u)}</dd></div>`).join("")}</dl>`;if(e.type==="image"||e.type==="gallery"){let o=(e.type==="image"?[e.asset]:e.assets??[]).map(T).join("");o&&(a=`<figure class="record-visual">${o}</figure>`)}else e.type==="timeline"?a=`<ol class="record-timeline">${s.map(o=>`<li><strong>${i(o.title??o.label)}</strong> ${i(o.summary??o.text)}</li>`).join("")}</ol>`:e.type==="diagram"||e.type==="comparison"?a=`<dl class="record-diagram${e.type==="diagram"?" diagram-sequence":""}">${s.map(({label:o,text:u})=>`<div><dt>${i(o)}</dt><dd>${i(u)}</dd></div>`).join("")}</dl>`:e.type==="interactive"&&(a=`<div class="record-steps">${s.map(({label:o,text:u,asset:l})=>`<details><summary>${i(o)}</summary>${l?`<figure class="record-visual">${T(l)}</figure>`:""}<p>${i(u)}</p></details>`).join("")}</div>`);return r+a}function W(e){let t=M["ruvy-avatar"];return`<div class="ruvy-comment"><img src="${i(_("ruvy-avatar"))}" alt="${i(t.alt)}" width="44" height="44"><p class="ruvy-bubble">${i(e)}</p></div>`}function F(e,t){let r=new Map,s=e.filter(a=>a.level<=t).sort((a,o)=>a.level-o.level||a.order-o.order);for(let a of s)r.has(a.level)||r.set(a.level,[]),r.get(a.level).push(a);return r}function oe({basic:e,specialties:t=[],events:r=[]},s,a,o){let u=t.reduce((c,f)=>f.level<=s&&(!c||f.level>c.level)?f:c,null),l=[...F(r,s).values()],n=l.at(-1),h=l.slice(0,-1).reduce((c,f)=>c+f.length,0);return[e?.level<=s&&e.text?{title:"\u57FA\u672C\u60C5\u5831",text:e.text}:null,u?.text?{title:"\u5F97\u610F\u9B54\u6CD5",text:u.text}:null,n?{title:"\u8A18\u9332",text:n.map(c=>c.summary??c.text).join(""),showHistory:h>=2}:null].filter(Boolean).map(c=>`<section class="data-section profile-section">
    <h2 class="data-label">${c.title}</h2>
    ${C(c)}
    ${c.showHistory?`<a class="history-link" href="#record/${i(a)}/history${o}">\u904E\u53BB\u306E\u8A18\u9332\u3092\u898B\u308B</a>`:""}
  </section>`).join("")}function le(e,t,r,s){let a=y.level(e.id),o=F(t.profile?.events??[],a);o.delete([...o.keys()].at(-1));let u=c=>Math.max(1,Math.floor((c-1)/5)*5+1),l=[...new Set([...o.keys()].map(u))],n=l.includes(r)?r:l.at(-1),h=`#record/${i(e.id)}`,d=[...o].filter(([c])=>u(c)===n);g.innerHTML=`<article class="spatial database-view detail-view" aria-label="\u904E\u53BB\u306E\u8A18\u9332">
    ${x()}
    <div class="archive-content">
      <header class="database-header">
        <h1>\u904E\u53BB\u306E\u8A18\u9332</h1>
        <p class="jp-subtitle">${i(S[e.id]??e.title)}</p>
      </header>
      ${l.length?`<nav class="history-ranges" aria-label="\u8868\u793A\u3059\u308B\u30EC\u30D9\u30EB\u7BC4\u56F2">
        ${l.map(c=>`<a class="history-link" href="${h}/history/${c}${s}"
          ${c===n?'aria-current="page"':""}>L${c}\u301CL${Math.min(c+4,a)}</a>`).join("")}
      </nav>`:'<p class="readout-copy">\u95B2\u89A7\u3067\u304D\u308B\u904E\u53BB\u306E\u8A18\u9332\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>'}
      ${d.map(([c,f])=>`<section class="data-section profile-section">
        <h2 class="data-label">L${c}</h2>
        ${C({type:"timeline",items:f})}
      </section>`).join("")}
      <a class="history-link" href="${h}${s}">\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306B\u623B\u308B</a>
    </div>
  </article>`}function ie(e){g.innerHTML=`<article class="spatial database-view detail-view story-detail" aria-label="STORY">
    ${x()}
    <div class="archive-content">
      <header class="database-header"><h1>STORY</h1></header>
      ${e.map(({id:t,observation:r,sections:s})=>(s.length?s:[{title:t==="prologue"?"\u672A\u89B3\u6E2C\u306E\u4E16\u754C":"\u4E00\u5E74\u751F \u2014 \u5165\u5B66",text:r}]).map(a=>`<section class="data-section">
        <h2 class="data-label">${i(a.title)}</h2>
        ${a.level>y.level(t)?V():C(a)}
      </section>`).join("")).join("")}
    </div>
  </article>`}function ce(e,t,r){let s=y.level(e.id),a=e.category||(e.id==="magic"?"magic":"world"),o=z[e.id]==="group/story",u=o?L.story.icon:ee[a]??"archive",n=(t.visuals??[]).filter(({level:p})=>(p??0)<=s).map(({asset:p,zoom:$})=>{let b=T(p);return b&&$?`<a class="world-map" href="${i(M[p].src)}" target="_blank" rel="noopener">${b}<span>\u5730\u56F3\u3092\u62E1\u5927 \u2197</span></a>`:b}).join(""),h=T(t.asset),d=t.sections??[],c=a==="characters"?t.profile:null,f=a==="characters"?O([...new Set([...t.related??[],...d.filter(({level:p})=>p<=s).flatMap(({related:p})=>p??[])])]):[],D=!!t.observation?[t.observation,...(t.observationAdditions??[]).filter(({level:p})=>p<=s).map(({text:p})=>p)].join(""):"\u89B3\u6E2C\u30C7\u30FC\u30BF\u306F\u6E96\u5099\u4E2D\u3067\u3059\u3002";g.innerHTML=`<article class="spatial database-view detail-view${o?" story-detail":""}" aria-label="${i(e.title)}">
    ${x()}
    <div class="archive-content">
      <div class="archive-toolbar"><span class="index-number">L${s}</span></div>
      <header class="database-header">
        <h1>${i(e.title)}</h1>
        ${S[e.id]?`<p class="jp-subtitle">${i(S[e.id])}</p>`:""}
      </header>
      ${n?`<figure class="record-visual world-visual">${n}</figure>`:""}
      <div class="detail-hero${t.worldLayout?" world-detail-hero":""}">
        ${!n&&(!t.worldLayout||t.worldLayout==="visual")?`<div class="data-visual detail-visual" role="img" aria-label="${i(e.title)} \u306E\u8B58\u5225\u6295\u5F71">
          ${h?`<div class="asset-hologram">${h}</div>`:G(u)}
        </div>`:""}
        <section class="observation-panel">
          <span class="data-label">OBSERVATION</span>
          <p class="readout-copy">${i(D)}</p>
        </section>
      </div>
      ${t.ruvyComment?`<section class="data-section"><span class="data-label">RUVY ANALYSIS</span>
        ${W(t.ruvyComment)}
      </section>`:""}
      ${c?oe(c,s,e.id,r):d.map(p=>{let $=p.level>s;return`<section class="data-section">
          <h2 class="data-label">${$?`L${p.level} / ADDITIONAL DATA`:i(p.title)}</h2>
          ${$?V():C(p,s)+(p.analysis?W(p.analysis):"")}
        </section>`}).join("")}
      ${f.length?`<details class="record-related"><summary>RELATED RECORDS</summary>${I(f)}</details>`:""}

    </div>
  </article>`}function N(e){g.innerHTML=`<section class="spatial error-view">${x()}<div class="error-message"><span>NO SIGNAL</span><p>${i(e)}</p></div></section>`}async function H(e=!0){K.textContent=`L${Math.max(y.level("prologue"),y.level("academy"))}`,E?.abort();let t=++w,[r,s]=location.hash.slice(1).split("?",2),a=!r||r==="home"?"archive":r==="equipment"||r==="group/equipment"?"record/v-frame":r,o=a.startsWith("group/")?a.slice(6):a,u=/^characters\/([a-z]+)$/.exec(o),l=u?"characters":o==="current-world"?"new-world":o,n=Object.hasOwn(L,l)?L[l]:null,h=/^record\/([^/]+)\/history(?:\/([1-9]\d*))?$/.exec(a),d=[...A,...P].find(({id:v,category:m})=>a===`record/${v}`||m==="characters"&&v===h?.[1]),c=new URLSearchParams(s).get("label"),f=d?.category==="characters"&&Z.some(([v])=>v===c),R=f?`?label=${c}`:"";B.hidden=a==="archive",B.href="#"+(h&&d?`record/${d.id}${R}`:f?`characters/${c}`:z[d?.id]??d?.category??n?.parent??"archive");let D=d&&y.level(d.id)<(d.minLevel??0),p=n&&y.level(`group/${l}`)<(n.minLevel??0),$=D||p,b=$?"RESTRICTED":h&&d?`${d.title} / \u904E\u53BB\u306E\u8A18\u9332`:d?.title??n?.title;if(document.title=b?`${b} / BERYL`:"BERYL",a==="archive")se();else if($)g.innerHTML=`<section class="spatial database-view"><div class="archive-content">
      <h1>RESTRICTED</h1><p class="readout-copy">\u672A\u89E3\u653E\u306E\u89B3\u6E2C\u8A18\u9332\u3067\u3059\u3002</p>${V()}
      ${d?.id==="kingdom"&&y.level("kanato")>=1?I(O(["kanato"])):""}
    </div></section>`;else if(n===L.story){let v=new AbortController;E=v,g.innerHTML='<section class="spatial loading-view"><span class="loading-ring"></span><span>ACQUIRING SIGNAL</span></section>';try{let m=await Promise.all(n.entries.map(async k=>{let U=await fetch(j[k],{signal:v.signal});if(!U.ok)throw new Error("Story unavailable");return U.json()}));if(v.signal.aborted||t!==w)return;ie(m)}catch{if(v.signal.aborted||t!==w)return;N("\u89B3\u6E2C\u8A18\u9332\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F")}}else if(n)if(n.overviewRecord){let v=new AbortController;E=v;try{let m=await fetch(j[n.overviewRecord],{signal:v.signal});if(!m.ok)throw new Error("Overview unavailable");let k=await m.json();if(v.signal.aborted||t!==w)return;Y({...n,overviewText:k.observation})}catch{if(v.signal.aborted||t!==w)return;Y({...n,overviewText:"\u89B3\u6E2C\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002"})}}else Y(n,u?.[1]);else if(d){let v=new AbortController;E=v,g.innerHTML='<section class="spatial loading-view"><span class="loading-ring"></span><span>ACQUIRING SIGNAL</span></section>';try{let m=await fetch(j[d.id],{signal:v.signal});if(!m.ok)throw new Error("Record unavailable");let k=await m.json();if(v.signal.aborted||t!==w)return;h?le(d,k,Number(h[2]),R):ce(d,k,R)}catch{if(v.signal.aborted||t!==w)return;N("\u89B3\u6E2C\u8A18\u9332\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F")}}else N("\u89B3\u6E2C\u8A18\u9332\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093");e&&(g.focus({preventScroll:!0}),window.scrollTo(0,0))}window.addEventListener("hashchange",()=>H());async function ne(){if(J){await H(!1);return}let e=document.querySelector("#boot"),t=e.querySelector(".boot-logo");t.src=t.dataset.src,e.showModal();let r=new Promise(s=>setTimeout(s,2400));e.addEventListener("close",()=>g.focus({preventScroll:!0}),{once:!0}),document.querySelector("#skip-boot").addEventListener("click",()=>e.close()),await Promise.all([r,H(!1)]),e.open&&e.close()}ne();
