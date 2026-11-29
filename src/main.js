import { assets, codes, demos, recordPaths, records } from './catalog.js';
import { createAccess } from './access.js';

const access = createAccess(codes);
const screen = document.querySelector('#screen');
const dialog = document.querySelector('#access');
const form = document.querySelector('#code-form');
const input = document.querySelector('#code');
const feedback = document.querySelector('#feedback');
const announcement = document.querySelector('#announcement');
const parentLink = document.querySelector('#parent-link');
const accessLevel = document.querySelector('#access-level');
const novel = 'https://kakuyomu.jp/works/11054822664931823071';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const channels = [
  { id: 'world', label: 'WORLD', icon: 'world', route: 'group/world' },
  { id: 'characters', label: 'CHARACTERS', icon: 'identity', route: 'characters' },
  { id: 'story', label: 'STORY', icon: 'memo', route: 'group/story' },
];
const groups = {
  world: { title: 'WORLD', parent: 'archive', icon: 'world', entries: [
    { title: 'PREVIOUS WORLD', subtitle: '転生前の世界', route: 'group/previous-world' },
    { title: 'CURRENT WORLD', subtitle: '転生後の世界', route: 'group/new-world' },
  ] },
  'previous-world': { title: 'PREVIOUS WORLD', subtitle: '転生前の世界', parent: 'group/world', icon: 'world',
    overviewRecord: 'previous-world', entries: ['veridian', 'planetary-survey',
      { title: 'V-FRAME', subtitle: '装備', route: 'record/v-frame' }] },
  'new-world': { title: 'CURRENT WORLD', subtitle: '転生後の世界', parent: 'group/world', icon: 'world', minLevel: 1,
    overview: '魔法が人々の暮らしに根づき、王国や自治領が存在する世界。アカトキにとっては、身近な生活から自然の法則まで未知のことばかり。土地や人々、魔法の仕組みを知ることが、新たな世界を理解する手掛かりになる。',
    entries: ['kanato', 'magic',
      { title: 'CREATURES', subtitle: '魔物', route: 'creatures' }] },
  regions: { title: 'REGIONS', subtitle: '地域', parent: 'group/new-world', icon: 'world', minLevel: 1,
    overview: '王国や都市、町や集落など、人々が暮らす場所をまとめた観測記録。土地ごとの歴史や文化、地理的な特徴を整理し、アカトキが訪れた地域とその周辺をたどる。',
    entries: ['kingdom', 'kanato'] },
  story: { title: 'STORY', parent: 'archive', icon: 'memo', entries: ['prologue', 'academy'] },
  characters: { title: 'CHARACTERS', parent: 'archive', icon: 'identity',
    entries: records.filter(({ category }) => category === 'characters').map(({ id }) => id) },
  creatures: { title: 'CREATURES', parent: 'group/new-world', icon: 'life', minLevel: 1,
    overview: '生物と魔物の観測記録。', entries: ['kanato-creature'] },
};
const categoryIcons = { world: 'world', characters: 'identity', equipment: 'equipment', creatures: 'life', magic: 'energy' };
const characterLabels = [
  ['lead', '主要人物'], ['kanato', 'カナト'], ['students', '学術院生'], ['faculty', '教員'],
];
const subtitles = {
  'veridian': 'ヴェリディアン', 'planetary-survey': '惑星調査員',
  'continent': 'セレディア大陸', 'kingdom': 'オルヴェーヌ王国', roan: '王都ロアン', 'elnoa-academy': 'エルノワ学術院', 'kanato': 'カナト', 'magic': '魔法',
  'academy': '学術院編', 'akatoki': 'アカトキ', 'ruvy': 'ルヴィー',
  'v-frame': '装備', 'veil': '防護ユニット', 'vista': '観測拡張ユニット', 'vex': '危険生物撃退ユニット',
  bern: 'ベルン', marta: 'マルタ', kyle: 'カイル', glen: 'グレン', nora: 'ノーラ',
  yuan: 'ユアン', milia: 'ミリア', valdis: 'ヴァルディス', rinnet: 'リネット', emil: 'エミル', liesel: 'リーゼル', 'kanato-creature': 'カナトの魔物',
  finn: 'フィン', roland: 'ロラン', adelia: 'アデリア', clarice: 'クラリス',
  edgar: 'エドガー', hugo: 'ヒューゴ', vera: 'ヴェラ',
  'previous-world': '転生前',
};
const recordParents = {
  'prologue': 'group/story', 'academy': 'group/story',
  'previous-world': 'group/previous-world', 'veridian': 'group/previous-world',
  'planetary-survey': 'group/previous-world',
  'continent': 'group/new-world', 'kingdom': 'group/new-world',
  'kanato': 'group/new-world', roan: 'record/kingdom', 'elnoa-academy': 'record/kingdom', 'magic': 'group/new-world',
  'v-frame': 'group/previous-world', 'veil': 'record/v-frame', 'vista': 'record/v-frame', 'vex': 'record/v-frame',
  'akatoki': 'characters', 'ruvy': 'characters',
  'kanato-creature': 'creatures',
};
const glyphPaths = {
  world: '<circle cx="24" cy="24" r="17"/><ellipse cx="24" cy="24" rx="8" ry="17"/><path d="M7 24h34M11 14c8 6 18 6 26 0M11 34c8-6 18-6 26 0"/>',
  person: '<circle cx="24" cy="16" r="8"/><path d="M8 41c0-10 7-15 16-15s16 5 16 15M16 9l-3-3m19 3 3-3"/>',
  equipment: '<path d="M24 5 41 15v19L24 44 7 34V15L24 5Z M24 5v19M7 15l17 9 17-9M24 24v20"/>',
  life: '<path d="M12 7c25 4 1 24 24 34M36 7c-25 4-1 24-24 34M15 13h18M17 21h14M17 29h14M15 36h18"/>',
  energy: '<path d="m27 5-18 23h14l-3 15 19-25H25L27 5Z"/>',
  memo: '<path d="M12 11h24v26H12zM17 17h14M17 23h14M17 29h8"/>',
  identity: '<circle cx="24" cy="24" r="14"/><path d="M24 5v8m0 22v8M5 24h8m22 0h8M16 24h4l2-5 3 10 2-5h5"/>',
};
let returnFocus;
let request;
let submitting = false;
let renderSerial = 0;

function escape(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}
function glyph(name, className = '') {
  return `<svg class="glyph ${className}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphPaths[name] || glyphPaths.memo}</svg>`;
}
function coreSvg(variant = 'home') {
  return `<svg class="crystal-core crystal-core-${variant}" viewBox="0 0 280 300" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="core-edge-${variant}" x1=".12" y1="0" x2=".87" y2="1"><stop stop-color="#d7fff4"/><stop offset=".43" stop-color="#7ee7cc"/><stop offset="1" stop-color="#2b817e"/></linearGradient>
      <linearGradient id="core-shade-${variant}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#adffe7" stop-opacity=".17"/><stop offset="1" stop-color="#25a390" stop-opacity=".016"/></linearGradient>
      <radialGradient id="core-bloom-${variant}"><stop stop-color="#7af4d1" stop-opacity=".23"/><stop offset="1" stop-color="#7af4d1" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="140" cy="149" rx="137" ry="143" fill="url(#core-bloom-${variant})"/>
    <g class="crystal-float">
      <path d="M140 27 244 85v128L140 273 36 213V85L140 27Z" fill="url(#core-shade-${variant})" stroke="url(#core-edge-${variant})" stroke-width="1.7"/>
      <path d="m140 27 0 246M36 85l104 64 104-64M36 213l104-64 104 64" stroke="url(#core-edge-${variant})" stroke-width="1.35" opacity=".9"/>
      <path d="m140 27 104 58v128l-104-64z" fill="#7ce1c5" opacity=".045"/>
      <path d="m140 27-104 58v128l104-64z" fill="#b0fae0" opacity=".07"/>
      <path d="m140 149 104 64-104 60" stroke="#84e6cd" opacity=".45"/>
      <path d="M140 27 36 85m104-58 104 58" stroke="#d3fff0" opacity=".5"/>
      <circle cx="140" cy="149" r="4" fill="#dcfff7"/>
    </g>
  </svg>`;
}
function stageOrbits() {
  return `<div class="orbits" aria-hidden="true"><i class="orbit orbit-one"></i><i class="orbit orbit-two"></i><i class="orbit orbit-three"></i><i class="orbit-scan"></i></div>`;
}
function cornerAccents() {
  return `<div class="stage-corner corner-tl"></div><div class="stage-corner corner-tr"></div><div class="stage-corner corner-bl"></div><div class="stage-corner corner-br"></div>`;
}
function homeView() {
  screen.innerHTML = `<section class="spatial home-view" aria-label="BERYL メインメニュー">
    ${cornerAccents()}
    <div class="home-stage">
      ${stageOrbits()}
      <div class="core-home">
        <div class="core-echo"></div>
        ${coreSvg()}
      </div>
      <div class="node-network" aria-label="モジュール">
        ${channels.map((channel, index) => `<a class="module module-${index + 1}" href="#${channel.route}" aria-label="${channel.label}" title="${channel.label}">
          <span class="module-target"><span class="module-glow"></span>${glyph(channel.icon)}</span>
          <span class="module-label">${channel.label}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}
function recordLinks(ids = []) {
  return ids.flatMap((id) => {
    const record = records.find((item) => item.id === id);
    if (!record) return [];
    const level = access.level(id);
    if (level < (record.minLevel ?? 0)) return [];
    const labels = record.labels?.filter((label) => label !== 'lead' || level >= (record.leadLevel ?? 0));
    return [{ title: record.title, subtitle: subtitles[id] ?? '', route: `record/${id}`, labels }];
  });
}
function signalLinks(items, timeline = false) {
  return `<nav class="signal-menu${timeline ? ' signal-menu-timeline' : ''}" aria-label="詳細データへのリンク">
    ${items.map((item, index) => `<a class="signal-link" href="#${escape(item.route)}" style="--entry:${index}">
      <span class="signal-track" aria-hidden="true"></span>
      <span class="signal-name"><span>${escape(item.title)}</span>${item.subtitle ? `<small>${escape(item.subtitle)}</small>` : ''}</span>
      <span class="signal-target" aria-hidden="true"><i></i><svg viewBox="0 0 42 14"><path d="M1 7h34m-6-5 6 5-6 5"/><path d="M7 3v8m5-6v4m5-6v8"/></svg></span>
    </a>`).join('')}
  </nav>`;
}
function groupView(group, characterLabel) {
  const items = group.entries.flatMap((item) => typeof item === 'string' ? recordLinks([item]) : [item]);
  const filters = group === groups.characters
    ? characterLabels.filter(([label]) => items.some((item) => item.labels?.includes(label)))
    : [];
  const active = filters.some(([label]) => label === characterLabel) ? characterLabel : '';
  const visibleItems = active ? items.filter((item) => item.labels.includes(active))
    .map((item) => ({ ...item, route: `${item.route}?label=${active}` })) : items;
  const isOverview = !!(group.overviewRecord || group.overview);
  screen.innerHTML = `<section class="spatial database-view group-view" aria-label="${escape(group.title)}">
    ${cornerAccents()}
    <div class="archive-content">
      <header class="database-header">
        <h1>${escape(group.title)}</h1>
        ${group.subtitle ? `<p class="jp-subtitle">${escape(group.subtitle)}</p>` : ''}
      </header>
      ${isOverview ? `<div class="overview-layout">
        <div class="data-visual" role="img" aria-label="${escape(group.title)} の識別図">${hologram(group.icon, 'category')}</div>
        <section class="overview-panel"><span class="data-label">OVERVIEW</span><p>${escape(group.overviewText || group.overview || '観測データは準備中です。')}</p></section>
      </div>` : `<div class="group-intro">
        <div class="data-visual group-visual" role="img" aria-label="${escape(group.title)} の識別図">${hologram(group.icon, 'category')}</div>
      </div>`}
      ${filters.length ? `<nav class="character-filters" aria-label="人物の絞り込み">
        ${[['', 'すべて'], ...filters].map(([label, title]) => `<a href="#characters${label ? '/' + label : ''}"
          ${label === active ? 'aria-current="page"' : ''}>${title}</a>`).join('')}
      </nav>` : ''}
      ${signalLinks(visibleItems, group.timeline)}
    </div>
  </section>`;
}

function hologram(type, variant = 'record') {
  const id = `viz-${variant}`;
  const prefix = `<svg class="hologram hologram-${type}" viewBox="0 0 460 480" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="${id}-glow"><stop stop-color="#5ae5c9" stop-opacity=".26"/><stop offset="1" stop-color="#5ae5c9" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}-stroke" x1=".2" y1="0" x2=".85" y2="1"><stop stop-color="#c5fff0"/><stop offset=".5" stop-color="#65cdb8"/><stop offset="1" stop-color="#257b7a"/></linearGradient>
    <clipPath id="${id}-sphere"><circle cx="230" cy="239" r="125"/></clipPath></defs>
    <ellipse cx="230" cy="239" rx="211" ry="213" fill="url(#${id}-glow)"/>
    <g class="holo-rings" stroke="#88ead0" stroke-opacity=".16"><ellipse cx="230" cy="260" rx="193" ry="51"/><ellipse cx="230" cy="260" rx="175" ry="76" transform="rotate(-33 230 260)"/><circle cx="230" cy="239" r="168" stroke-dasharray="3 13"/></g>`;
  let shape = '';
  if (type === 'world') {
    shape = `<g class="holo-object" stroke="url(#${id}-stroke)" stroke-width="1.4">
      <circle cx="230" cy="239" r="125" fill="#3fd4b6" fill-opacity=".037"/>
      <g clip-path="url(#${id}-sphere)"><ellipse cx="230" cy="239" rx="57" ry="125"/><ellipse cx="230" cy="239" rx="102" ry="125"/><path d="M105 239h250M117 190h226M117 288h226M140 151h180M140 327h180"/><path d="M230 114v250"/></g>
      <path d="M135 145q-30 95 38 155 40 38 67 51" opacity=".16" stroke-width="10"/>
      <circle cx="230" cy="239" r="125" stroke-width="2.1"/>
    </g>`;
  } else if (type === 'identity' || type === 'memo') {
    shape = `<g class="holo-object" stroke="url(#${id}-stroke)" stroke-width=".4" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(38 47) scale(8)">${glyphPaths[type]}</g>
    </g>`;
  } else if (type === 'equipment' || type === 'archive') {
    shape = `<g class="holo-object" stroke="url(#${id}-stroke)" stroke-width="1.8" stroke-linejoin="round">
      <path d="M230 88 354 167v147L230 390 106 314V167L230 88Z" fill="#66eac5" fill-opacity=".054"/>
      <path d="M230 88v151m0 0v151M106 167l124 72 124-72M106 314l124-75 124 75"/>
      <path d="m230 124 89 58v113l-89 55-89-55V182l89-58Z" opacity=".3"/><path d="m141 182 89 56 89-56" opacity=".3"/>
      <circle cx="230" cy="239" r="7" fill="#a0fff1" stroke="none"/>
    </g>`;
  } else if (type === 'energy') {
    shape = `<g class="holo-object" stroke="url(#${id}-stroke)" stroke-width="1.8">
      <circle cx="230" cy="239" r="112" stroke-dasharray="6 9"/><ellipse cx="230" cy="239" rx="66" ry="151" transform="rotate(32 230 239)"/><ellipse cx="230" cy="239" rx="66" ry="151" transform="rotate(-32 230 239)"/>
      <path d="m238 103-95 153h78l-14 122 110-173h-82l3-102Z" fill="#53debe" fill-opacity=".085"/>
      <path d="M230 102v-28m0 330v-28M95 239H65m330 0h-30" stroke-opacity=".45"/>
    </g>`;
  } else {
    shape = `<g class="holo-object" stroke="url(#${id}-stroke)" stroke-width="1.6" stroke-linejoin="round">
      <path d="M230 96 302 145 342 231 301 335 230 384 150 331 112 237 150 141Z" fill="#64cdb6" fill-opacity=".046"/>
      <path d="M230 96 218 164 302 145 265 226 342 231 265 226 301 335 210 298 230 384 210 298 150 331 181 233 112 237 181 233 150 141 218 164 181 233 265 226 218 164 210 298"/>
      <circle cx="218" cy="164" r="5" fill="#adffea"/><circle cx="265" cy="226" r="5" fill="#adffea"/>
    </g>`;
  }
  return `${prefix}${shape}<g class="holo-crosshair" stroke="#a9ffe5" stroke-opacity=".48" stroke-width="1"><path d="M51 239h22M387 239h22M230 62v20M230 398v20"/><circle cx="230" cy="239" r="176" stroke-opacity=".13"/></g></svg>`;
}
function restrictedSection() {
  return `<p class="readout-restricted">アクセスレベルが不足しています</p>
    <div class="readout-restricted-actions"><button data-code type="button">ENTER CODE</button><a href="${novel}" target="_blank" rel="noopener noreferrer">READ STORY ↗</a></div>`;
}
function assetUrl(id) {
  const { src } = assets[id];
  return id === 'ruvy-avatar' && typeof BERYL_RUVY_REVISION === 'string'
    ? `${src}?v=${BERYL_RUVY_REVISION}` : src;
}

function assetImage(id) {
  const image = Object.hasOwn(assets, id) ? assets[id] : null;
  return image ? `<img src="${escape(assetUrl(id))}" alt="${escape(image.alt)}" loading="lazy" decoding="async">` : '';
}

function contentBlock(section, level = 0) {
  const text = section.text ? `<p class="readout-copy">${escape(section.text)}</p>` : '';
  const items = section.items ?? [];
  let visual = '';
  if (section.type === 'links') {
    return signalLinks(recordLinks(section.records));
  }
  if (section.type === 'modules') {
    return `<dl class="record-diagram">${items.map(({ label, text, level: required }) => required > level
      ? `<div><dt>L${required} / ADDITIONAL DATA</dt><dd>${restrictedSection()}</dd></div>`
      : `<div><dt>${escape(label)}</dt><dd>${escape(text)}</dd></div>`).join('')}</dl>`;
  }
  if (section.type === 'image' || section.type === 'gallery') {
    const images = (section.type === 'image' ? [section.asset] : section.assets ?? []).map(assetImage).join('');
    if (images) visual = `<figure class="record-visual">${images}</figure>`;
  } else if (section.type === 'timeline') {
    visual = `<ol class="record-timeline">${items.map((item) =>
      `<li><strong>${escape(item.title ?? item.label)}</strong> ${escape(item.summary ?? item.text)}</li>`).join('')}</ol>`;
  } else if (section.type === 'diagram' || section.type === 'comparison') {
    visual = `<dl class="record-diagram${section.type === 'diagram' ? ' diagram-sequence' : ''}">${items.map(({ label, text }) =>
      `<div><dt>${escape(label)}</dt><dd>${escape(text)}</dd></div>`).join('')}</dl>`;
  } else if (section.type === 'interactive') {
    visual = `<div class="record-steps">${items.map(({ label, text, asset }) =>
      `<details><summary>${escape(label)}</summary>${asset ? `<figure class="record-visual">${assetImage(asset)}</figure>` : ''}<p>${escape(text)}</p></details>`).join('')}</div>`;
  }
  return text + visual;
}

function ruvyAnalysis(comment) {
  const avatar = assets['ruvy-avatar'];
  return `<div class="ruvy-comment"><img src="${escape(assetUrl('ruvy-avatar'))}" alt="${escape(avatar.alt)}" width="44" height="44"><p class="ruvy-bubble">${escape(comment)}</p></div>`;
}

function eventGroups(events, level) {
  const groups = new Map();
  const visible = events.filter((event) => event.level <= level)
    .sort((a, b) => a.level - b.level || a.order - b.order);
  for (const event of visible) {
    if (!groups.has(event.level)) groups.set(event.level, []);
    groups.get(event.level).push(event);
  }
  return groups;
}

function profileView({ basic, specialties = [], events = [] }, level, id, filterQuery) {
  const specialty = specialties.reduce((latest, entry) =>
    entry.level <= level && (!latest || entry.level > latest.level) ? entry : latest, null);
  const groups = [...eventGroups(events, level).values()];
  const latest = groups.at(-1);
  const olderCount = groups.slice(0, -1).reduce((count, items) => count + items.length, 0);
  const blocks = [
    basic?.level <= level && basic.text ? { title: '基本情報', text: basic.text } : null,
    specialty?.text ? { title: '得意魔法', text: specialty.text } : null,
    latest ? {
      title: '記録',
      text: latest.map((event) => event.summary ?? event.text).join(''),
      showHistory: olderCount >= 2,
    } : null,
  ];
  return blocks.filter(Boolean).map((block) => `<section class="data-section profile-section">
    <h2 class="data-label">${block.title}</h2>
    ${contentBlock(block)}
    ${block.showHistory
      ? `<a class="history-link" href="#record/${escape(id)}/history${filterQuery}">過去の記録を見る</a>` : ''}
  </section>`).join('');
}

function historyView(record, data, requestedRange, filterQuery) {
  const level = access.level(record.id);
  const groups = eventGroups(data.profile?.events ?? [], level);
  groups.delete([...groups.keys()].at(-1));
  const rangeStart = (eventLevel) => Math.max(1, Math.floor((eventLevel - 1) / 5) * 5 + 1);
  const ranges = [...new Set([...groups.keys()].map(rangeStart))];
  const active = ranges.includes(requestedRange) ? requestedRange : ranges.at(-1);
  const base = `#record/${escape(record.id)}`;
  const sections = [...groups].filter(([eventLevel]) => rangeStart(eventLevel) === active);
  screen.innerHTML = `<article class="spatial database-view detail-view" aria-label="過去の記録">
    ${cornerAccents()}
    <div class="archive-content">
      <header class="database-header">
        <h1>過去の記録</h1>
        <p class="jp-subtitle">${escape(subtitles[record.id] ?? record.title)}</p>
      </header>
      ${ranges.length ? `<nav class="history-ranges" aria-label="表示するレベル範囲">
        ${ranges.map((start) => `<a class="history-link" href="${base}/history/${start}${filterQuery}"
          ${start === active ? 'aria-current="page"' : ''}>L${start}〜L${Math.min(start + 4, level)}</a>`).join('')}
      </nav>` : '<p class="readout-copy">閲覧できる過去の記録はありません。</p>'}
      ${sections.map(([eventLevel, items]) => `<section class="data-section profile-section">
        <h2 class="data-label">L${eventLevel}</h2>
        ${contentBlock({ type: 'timeline', items })}
      </section>`).join('')}
      <a class="history-link" href="${base}${filterQuery}">プロフィールに戻る</a>
    </div>
  </article>`;
}

function storyView(chapters) {
  screen.innerHTML = `<article class="spatial database-view detail-view story-detail" aria-label="STORY">
    ${cornerAccents()}
    <div class="archive-content">
      <header class="database-header"><h1>STORY</h1></header>
      ${chapters.map(({ id, observation, sections }) => (sections.length ? sections : [{ title: id === 'prologue' ? '未観測の世界' : '一年生 — 入学', text: observation }]).map((section) => `<section class="data-section">
        <h2 class="data-label">${escape(section.title)}</h2>
        ${section.level > access.level(id) ? restrictedSection() : contentBlock(section)}
      </section>`).join('')).join('')}
    </div>
  </article>`;
}

function detailView(record, data, filterQuery) {
  const level = access.level(record.id);
  const category = record.category || (record.id === 'magic' ? 'magic' : 'world');
  const story = recordParents[record.id] === 'group/story';
  const type = story ? groups.story.icon : categoryIcons[category] ?? 'archive';
  const visuals = data.visuals ?? [];
  const images = visuals.filter(({ level: required }) => (required ?? 0) <= level)
    .map(({ asset, zoom }) => {
      const image = assetImage(asset);
      return image && zoom ? `<a class="world-map" href="${escape(assets[asset].src)}" target="_blank" rel="noopener">${image}<span>地図を拡大 ↗</span></a>` : image;
    }).join('');
  const image = assetImage(data.asset);
  const sections = data.sections ?? [];
  const profile = category === 'characters' ? data.profile : null;
  const related = category === 'characters' ? recordLinks([
    ...new Set([...(data.related ?? []), ...sections.filter(({ level: required }) => required <= level)
      .flatMap(({ related }) => related ?? [])]),
  ]) : [];
  const hasObservation = !!data.observation;
  const observation = hasObservation ? [data.observation, ...(data.observationAdditions ?? [])
    .filter(({ level: required }) => required <= level).map(({ text }) => text)].join('') : '観測データは準備中です。';
  screen.innerHTML = `<article class="spatial database-view detail-view${story ? ' story-detail' : ''}" aria-label="${escape(record.title)}">
    ${cornerAccents()}
    <div class="archive-content">
      <div class="archive-toolbar"><span class="index-number">L${level}</span></div>
      <header class="database-header">
        <h1>${escape(record.title)}</h1>
        ${subtitles[record.id] ? `<p class="jp-subtitle">${escape(subtitles[record.id])}</p>` : ''}
      </header>
      ${images ? `<figure class="record-visual world-visual">${images}</figure>` : ''}
      <div class="detail-hero${data.worldLayout ? ' world-detail-hero' : ''}">
        ${!images && (!data.worldLayout || data.worldLayout === 'visual') ? `<div class="data-visual detail-visual" role="img" aria-label="${escape(record.title)} の識別投影">
          ${image ? `<div class="asset-hologram">${image}</div>` : hologram(type)}
        </div>` : ''}
        <section class="observation-panel">
          <span class="data-label">OBSERVATION</span>
          <p class="readout-copy">${escape(observation)}</p>
        </section>
      </div>
      ${data.ruvyComment ? `<section class="data-section"><span class="data-label">RUVY ANALYSIS</span>
        ${ruvyAnalysis(data.ruvyComment)}
      </section>` : ''}
      ${profile ? profileView(profile, level, record.id, filterQuery) : sections.map((section) => {
        const locked = section.level > level;
        return `<section class="data-section">
          <h2 class="data-label">${locked ? `L${section.level} / ADDITIONAL DATA` : escape(section.title)}</h2>
          ${locked ? restrictedSection() : contentBlock(section, level) + (section.analysis ? ruvyAnalysis(section.analysis) : '')}
        </section>`;
      }).join('')}
      ${related.length ? `<details class="record-related"><summary>RELATED RECORDS</summary>${signalLinks(related)}</details>` : ''}

    </div>
  </article>`;
}

function showError(message) {
  screen.innerHTML = `<section class="spatial error-view">${cornerAccents()}<div class="error-message"><span>NO SIGNAL</span><p>${escape(message)}</p></div></section>`;
}
async function render(focus = true) {
  accessLevel.textContent = `L${Math.max(access.level('prologue'), access.level('academy'))}`;
  request?.abort();
  const serial = ++renderSerial;
  const [hash, query] = location.hash.slice(1).split('?', 2);
  const route = !hash || hash === 'home' ? 'archive'
    : hash === 'equipment' || hash === 'group/equipment' ? 'record/v-frame' : hash;
  const groupRoute = route.startsWith('group/') ? route.slice(6) : route;
  const characterFilter = /^characters\/([a-z]+)$/.exec(groupRoute);
  const groupId = characterFilter ? 'characters' : groupRoute === 'current-world' ? 'new-world' : groupRoute;
  const group = Object.hasOwn(groups, groupId) ? groups[groupId] : null;
  const historyRoute = /^record\/([^/]+)\/history(?:\/([1-9]\d*))?$/.exec(route);
  const record = [...records, ...demos].find(({ id, category }) => route === `record/${id}`
    || (category === 'characters' && id === historyRoute?.[1]));
  const label = new URLSearchParams(query).get('label');
  const fromFilter = record?.category === 'characters' && characterLabels.some(([id]) => id === label);
  const filterQuery = fromFilter ? `?label=${label}` : '';
  parentLink.hidden = route === 'archive';
  parentLink.href = '#' + (historyRoute && record ? `record/${record.id}${filterQuery}`
    : fromFilter ? `characters/${label}` : recordParents[record?.id] ?? record?.category ?? group?.parent ?? 'archive');
  const recordLocked = record && access.level(record.id) < (record.minLevel ?? 0);
  const groupLocked = group && access.level(`group/${groupId}`) < (group.minLevel ?? 0);
  const locked = recordLocked || groupLocked;
  const pageTitle = locked ? 'RESTRICTED'
    : historyRoute && record ? `${record.title} / 過去の記録` : record?.title ?? group?.title;
  document.title = pageTitle ? `${pageTitle} / BERYL` : 'BERYL';
  if (route === 'archive') homeView();
  else if (locked) {
    screen.innerHTML = `<section class="spatial database-view"><div class="archive-content">
      <h1>RESTRICTED</h1><p class="readout-copy">未解放の観測記録です。</p>${restrictedSection()}
      ${record?.id === 'kingdom' && access.level('kanato') >= 1 ? signalLinks(recordLinks(['kanato'])) : ''}
    </div></section>`;
  } else if (group === groups.story) {
    const controller = new AbortController();
    request = controller;
    screen.innerHTML = '<section class="spatial loading-view"><span class="loading-ring"></span><span>ACQUIRING SIGNAL</span></section>';
    try {
      const chapters = await Promise.all(group.entries.map(async (id) => {
        const response = await fetch(recordPaths[id], { signal: controller.signal });
        if (!response.ok) throw new Error('Story unavailable');
        return response.json();
      }));
      if (controller.signal.aborted || serial !== renderSerial) return;
      storyView(chapters);
    } catch {
      if (controller.signal.aborted || serial !== renderSerial) return;
      showError('観測記録を読み込めませんでした');
    }
  } else if (group) {
    if (group.overviewRecord) {
      const controller = new AbortController();
      request = controller;
      try {
        const response = await fetch(recordPaths[group.overviewRecord], { signal: controller.signal });
        if (!response.ok) throw new Error('Overview unavailable');
        const data = await response.json();
        if (controller.signal.aborted || serial !== renderSerial) return;
        groupView({ ...group, overviewText: data.observation });
      } catch {
        if (controller.signal.aborted || serial !== renderSerial) return;
        groupView({ ...group, overviewText: '観測データを読み込めませんでした。' });
      }
    } else groupView(group, characterFilter?.[1]);
  } else if (record) {
    const controller = new AbortController();
    request = controller;
    screen.innerHTML = `<section class="spatial loading-view"><span class="loading-ring"></span><span>ACQUIRING SIGNAL</span></section>`;
    try {
      const response = await fetch(recordPaths[record.id], { signal: controller.signal });
      if (!response.ok) throw new Error('Record unavailable');
      const data = await response.json();
      if (controller.signal.aborted || serial !== renderSerial) return;
      if (historyRoute) historyView(record, data, Number(historyRoute[2]), filterQuery);
      else detailView(record, data, filterQuery);
    } catch {
      if (controller.signal.aborted || serial !== renderSerial) return;
      showError('観測記録を読み込めませんでした');
    }
  } else showError('観測記録が見つかりません');
  if (focus) {
    screen.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function codeFeedback(message, invalid = false) {
  feedback.textContent = message;
  if (invalid) {
    input.setAttribute('aria-invalid', 'true');
    input.focus();
  } else {
    input.removeAttribute('aria-invalid');
  }
}

// Event delegation is needed because the code button can appear in a locked readout.
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-code]');
  if (!trigger || submitting) return;
  returnFocus = trigger;
  form.reset();
  codeFeedback('');
  dialog.showModal();
});
document.querySelector('#close-code').addEventListener('click', () => dialog.close());
function isOutsideAccessDialog(event) {
  if (event.target !== dialog) return false;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  return event.clientX < left || event.clientX > right ||
    event.clientY < top || event.clientY > bottom;
}
let startedOnAccessBackdrop = false;
dialog.addEventListener('pointerdown', (event) => {
  startedOnAccessBackdrop = isOutsideAccessDialog(event);
});
dialog.addEventListener('click', (event) => {
  if (startedOnAccessBackdrop && isOutsideAccessDialog(event)) dialog.close();
  startedOnAccessBackdrop = false;
});
dialog.addEventListener('close', () => {
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
});
input.addEventListener('input', () => codeFeedback(''));
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitting) return;
  if (!input.value.trim()) {
    codeFeedback('コードを入力してください。', true);
    return;
  }
  submitting = true;
  try {
    const result = await access.register(input.value);
    if (result === 'registered') {
      dialog.close();
      await render(false);
      if (!returnFocus?.isConnected) screen.focus({ preventScroll: true });
      announcement.textContent = 'アクセスコードを登録しました。';
    } else if (result === 'duplicate') {
      codeFeedback('このコードは登録済みです。');
    } else {
      codeFeedback('コードが一致しません。', true);
    }
  } catch {
    codeFeedback('照合できませんでした。HTTPS または localhost で開き直してください。');
  } finally {
    submitting = false;
  }
});
window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); render(); });

async function start() {
  if (reducedMotion) { await render(false); return; }
  const boot = document.querySelector('#boot');
  const logo = boot.querySelector('.boot-logo');
  logo.src = logo.dataset.src;
  boot.showModal();
  const minimumDisplay = new Promise((resolve) => setTimeout(resolve, 2400));
  boot.addEventListener('close', () => screen.focus({ preventScroll: true }), { once: true });
  document.querySelector('#skip-boot').addEventListener('click', () => boot.close());
  await Promise.all([minimumDisplay, render(false)]);
  if (boot.open) boot.close();
}
start();
