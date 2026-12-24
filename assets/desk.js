/* 기술 자료 창구: desk/desk.json(문제별 연결)과 desk/cases.json(자동 추출 사례)을 읽어 표시 */
{
  const SITE = './';
  const STAGE = { 양산: ['양산·현장 적용', 's1'], 파일럿: ['파일럿', 's2'], 전시: ['전시·시연', ''], 자료: ['발표 자료', ''], 미표기: ['단계 미표기', ''] };
  const FORMS = [['plan', '기안'], ['table', '보고서 표'], ['ppt', 'PPT']];
  const HINTS = ['캐비티 압력', '재생재', '협동로봇 체결', '레이저 용착'];
  const PAGE = 20;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const http = u => /^https?:\/\//.test(u) ? u : '#';
  const st = { p: 'cycle', q: '', stage: '', shown: PAGE, form: 'plan', picks: [] };
  let desk, all = [];

  const load = () => { try { return JSON.parse(localStorage.getItem('desk-v1')); } catch { return null; } };
  const save = () => { try { localStorage.setItem('desk-v1', JSON.stringify({ picks: st.picks, form: st.form })); } catch {} };
  const firstSentences = s => {
    let out = '';
    for (const x of s.split(/(?<=[가-힣)]\.)\s+/)) { if (out.length > 60 && (out + x).length > 170) break; out += (out ? ' ' : '') + x; }
    return out;
  };
  // 문제별 사례와 자동 추출 사례를 같은 모양으로 맞춘다
  const get = id => {
    if (desk.cases[id]) return { id, ...desk.cases[id] };
    const c = all.find(x => x.id === id);
    if (!c) return null;
    // 기사 제목은 '이름 — 요약' 꼴이라 문안에는 둘로 나눠 쓴다
    const cut = c.title.search(/ [—–] /);
    return { ...c, title: cut > 0 ? c.title.slice(0, cut) : c.title, text: cut > 0 ? c.title.slice(cut + 3) + '.' : firstSentences(c.text), key: c.wtt + '|' + c.title, source: c.source.replace(/,?\s*20\d\d-\d\d(-\d\d)?.*$/, ''), date: (c.source.match(/20\d\d-\d\d(-\d\d)?/) || [c.date])[0], auto: true };
  };
  const key = id => { const c = get(id); return c.auto ? c.key : id; };
  const unkey = k => desk.cases[k] ? k : (all.find(c => c.wtt + '|' + c.title === k) || {}).id;
  const picked = () => st.picks.map(unkey).filter(Boolean).map(get);

  /* ---------- 문안 ---------- */
  const problemOf = list => {
    const score = p => list.filter(c => p.ways.some(w => w.cases.includes(c.id))).length;
    const now = desk.problems.find(p => p.id === st.p);
    const best = [...desk.problems].sort((a, b) => score(b) - score(a))[0];
    return !score(best) ? null : score(now) === score(best) ? now : best;
  };
  const unchecked = c => c.auto || !c.checked;
  const cite = c => `${c.source}, ${c.date}${unchecked(c) ? ', 원문 확인 필요' : ''}`;
  const num = c => c.figure && !/미공개|실증/.test(c.figure) ? `${c.figure} (${c.label.replace(/\s*\(.*\)$/, '')})` : '';
  const RAW = '※ ‘원문 확인 필요’ 항목은 WTT 기사 요약이므로, 문서에 쓰기 전에 원문과 대조해야 함.';
  const NOTE = '※ 수치는 업체 발표와 보도 기준이며, 우리 공정에서의 효과는 별도 확인이 필요함.';
  // 기안 문체: 문장 끝의 '-다'를 명사형으로 바꾼다
  const noun = s => s.replace(/(이하|이내)다(?=\.|$)/g, '$1임').replace(/([가-힣])다(?=\.(\s|$)|$)/g, (m, x) => {
    if (x === '든') return '듦';
    if (x === '했') return '함';
    if (x === '됐') return '됨';
    if (x === '는') return '음';
    const n = x.charCodeAt(0) - 44032, tail = n % 28;
    return tail === 0 || tail === 4 ? String.fromCharCode(44032 + n - tail + 16) : x + '음';
  });
  const note = l => l.some(unchecked) ? NOTE + '\n' + RAW : NOTE;
  const plan = (l, p) => {
    const goal = p ? p.name : '[대상 공정] 개선', t = p && p.test;
    return [`제목: ${goal}을 위한 기술 검토(안)`.replace(/(\S)을 위한/, (m, c) => c + ((c.charCodeAt(0) - 44032) % 28 ? '을' : '를') + ' 위한'), '',
      '1. 목적', `- ${goal} 방안을 검토하고자 하며, 추진 내용을 보고하고 승인을 요청함.`, '',
      '2. 추진 배경 및 개요', ...(p ? [`- 검토 방향: ${noun(p.gist)}.`] : []), ...l.map(c => `- ${c.title}: ${noun(c.text)} (${cite(c)})`), '',
      '3. 주요 내용', ...(t ? [`- 우선 확인: ${noun(t.action)}.`, ...t.steps.map((s, i) => `  ${i + 1}) ${noun(s)}`), `- 완료 기준(안): ${noun(t.pass)}`] : ['- [확인할 공정과 방법 기입]']),
      '- 유의사항', ...l.map(c => `  · ${c.title}: ${c.limit}`), '',
      '4. 예상 소요 비용', ...(t ? [`- 필요 자원: ${t.effort}`] : []), '- 금액: [견적 확인 후 기입] 원', '',
      '5. 첨부파일', '- [견적서, 업체 자료]', '', note(l), '', '[출처]', ...l.map(c => `- ${c.source}: ${c.url}`)].join('\n');
  };
  const ppt = (l, p) => [p ? p.gist : '[핵심 메시지 기입]', '',
    ...l.flatMap(c => [`• ${c.title}${num(c) ? ': ' + num(c) : ''}`, `  - ${noun(c.text)}`, `  - 한계: ${c.limit}`]), '',
    ...(p && p.test ? [`▶ 다음 단계: ${p.test.action}`, ''] : []),
    '출처: ' + [...new Set(l.map(cite))].join(' / '), note(l)].join('\n');
  const HEAD = ['기술', '핵심 수치', '내용', '적용 단계', '한계', '출처'];
  const rows = l => l.map(c => [c.title, num(c) || '미공개', noun(c.text), STAGE[c.stage][0], c.limit, cite(c)]);
  const tableHtml = l => {
    const css = 'border:1px solid #999;padding:4px 6px;vertical-align:top;text-align:left';
    const r = rows(l).map((x, n) => `<tr>${x.map((v, i) => `<td style="${css}">${i === 5 ? `<a href="${esc(http(l[n].url))}">${esc(v)}</a>` : esc(v)}</td>`).join('')}</tr>`).join('');
    return `<table style="border-collapse:collapse"><tr>${HEAD.map(h => `<th style="${css};background:#e8edf5;color:#1a1a1a">${h}</th>`).join('')}</tr>${r}</table><p>${note(l).replace('\n', '<br>')}</p>`;
  };
  const tableText = l => [HEAD, ...rows(l)].map(r => r.join('\t')).join('\n') + '\n' + note(l);

  const drawSide = () => {
    const l = picked(), p = problemOf(l);
    $('count').textContent = l.length ? `담은 자료 ${l.length}건` : '담은 자료';
    for (const id of ['picks', 'forms', 'draft', 'copy']) $(id).hidden = !l.length;
    $('empty').hidden = !!l.length;
    $('picks').innerHTML = l.map(c => `<li><span>${esc(c.title)}</span><button data-drop="${esc(c.id)}" aria-label="${esc(c.title)} 빼기">빼기</button></li>`).join('');
    $('forms').innerHTML = FORMS.map(([id, n]) => `<button data-form="${id}" class="${st.form === id ? 'on' : ''}" aria-pressed="${st.form === id}">${n}</button>`).join('');
    if (st.form === 'table') $('draft').innerHTML = `<table><tr><th>기술</th><th>핵심 수치</th><th>적용 단계</th></tr>${rows(l).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[3])}</td></tr>`).join('')}</table><p style="margin-top:10px">복사하면 내용, 한계, 출처까지 6칸 표로 붙습니다.</p>`;
    else $('draft').textContent = st.form === 'plan' ? plan(l, p) : ppt(l, p);
    $('copy').textContent = FORMS.find(f => f[0] === st.form)[1] + (st.form === 'table' ? ' 복사' : ' 문안 복사');
    document.querySelectorAll('[data-pick]').forEach(b => {
      const on = st.picks.includes(key(b.dataset.pick));
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? '담음' : '담기';
    });
  };

  /* ---------- 문제별 화면 ---------- */
  const tag = c => `<span class="tag ${STAGE[c.stage][1]}">${STAGE[c.stage][0]}</span>${unchecked(c) ? '<span class="tag raw">원문 확인 필요</span>' : ''}`;
  const srcLine = c => `<p class="src"><a href="${esc(http(c.url))}" target="_blank" rel="noopener noreferrer">${esc(c.source)}</a> ${esc(c.date)} · <a href="${SITE}article.html?slug=${encodeURIComponent(c.wtt)}" target="_blank" rel="noopener noreferrer">WTT 기사</a>${c.checked === 0 ? ' · 원문을 열지 못해 WTT 기사 기준' : ''}</p>`;
  const caseHtml = id => {
    const c = get(id);
    return `<article class="case"><p class="fig"><strong>${esc(c.figure)}</strong><span>${esc(c.label)}</span></p>
      <div class="body"><h4>${esc(c.title)}${tag(c)}</h4><p>${esc(c.text)}</p><p class="limit"><b>한계</b> ${esc(c.limit)}</p>${srcLine(c)}</div>
      <button class="pick" data-pick="${id}" aria-label="${esc(c.title)} 담기"></button></article>`;
  };
  const terms = q => q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const search = q => {
    const t = terms(q);
    return all.map(c => {
      const h = c.title.toLowerCase(), b = (c.text + ' ' + c.mean).toLowerCase();
      if (!t.every(x => h.includes(x) || b.includes(x))) return null;
      return { c, s: t.filter(x => h.includes(x)).length };
    }).filter(Boolean).sort((a, b) => b.s - a.s || b.c.date.localeCompare(a.c.date)).map(x => x.c);
  };
  const drawProblem = () => {
    const p = desk.problems.find(x => x.id === st.p), t = p.test, n = search(p.q).length;
    $('view').innerHTML = `<header class="lead"><h2>${esc(p.name)}</h2><p>${esc(p.gist)}.</p></header>` +
      p.ways.map(w => `<section class="way"><h3><span>${esc(w.when)}</span><b>${esc(w.go)}</b></h3>${w.cases.map(caseHtml).join('')}</section>`).join('') +
      (t ? `<section class="test"><h3><small>작게 확인하는 방법</small>${esc(t.action)}</h3><ol>${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><dl><dt>완료 기준(안)</dt><dd>${esc(t.pass)}</dd><dt>필요 자원</dt><dd>${esc(t.effort)}</dd><dd><a href="${SITE}board.html#${t.id}" target="_blank" rel="noopener noreferrer">판단 보드에서 보기</a></dd></dl></section>` : '') +
      `<button class="more" data-q="${esc(p.q)}">‘${esc(p.q)}’ 관련 WTT 사례 ${n}건 모두 보기</button>`;
  };

  /* ---------- 검색 화면 ---------- */
  const hi = s => {
    const t = terms(st.q).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!t.length) return esc(s);
    return String(s).split(new RegExp(`(${t.join('|')})`, 'gi')).map((x, i) => i % 2 ? `<mark>${esc(x)}</mark>` : esc(x)).join('');
  };
  const drawSearch = () => {
    const found = search(st.q), l = found.filter(c => !st.stage || c.stage === st.stage);
    const btn = (id, n, k) => `<button data-stage="${id}" class="${st.stage === id ? 'on' : ''}" aria-pressed="${st.stage === id}">${n} ${k}</button>`;
    $('view').innerHTML = `<header class="lead"><h2>‘${esc(st.q)}’ 사례 ${found.length}건</h2></header>` + (found.length ? `<div class="bar">${btn('', '전체', found.length)}${Object.keys(STAGE).map(s => [s, found.filter(c => c.stage === s).length]).filter(x => x[1]).map(([s, k]) => btn(s, STAGE[s][0], k)).join('')}</div>` : '<p style="margin-top:12px">맞는 사례가 없습니다. 단어를 줄이거나 ‘사이클’, ‘검사’처럼 짧게 넣어 보세요.</p>') +
      l.slice(0, st.shown).map(c => { const g = get(c.id); return `<article class="case hit"><div class="body"><h4>${hi(c.title)}${tag(g)}</h4><p>${hi(firstSentences(c.text))}</p><details><summary>시사점과 확인할 점</summary><p>${hi(c.mean)}</p><p class="limit"><b>확인할 점</b> ${esc(c.limit)}</p></details>${srcLine(g)}</div><button class="pick" data-pick="${c.id}" aria-label="${esc(c.title)} 담기"></button></article>`; }).join('') +
      (l.length > st.shown ? `<button class="more" id="more">더 보기 (${l.length - st.shown}건 남음)</button>` : '');
  };
  const draw = () => {
    document.querySelectorAll('[data-p]').forEach(b => !st.q && b.dataset.p === st.p ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    $('navsel').value = st.q ? '' : st.p;
    st.q ? drawSearch() : drawProblem();
    drawSide();
  };
  const top = () => { if ($('view').getBoundingClientRect().top < 0) $('view').scrollIntoView(); };
  const go = id => { st.p = id; st.q = ''; $('q').value = ''; if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id); draw(); top(); };
  const ask = q => { st.q = q.trim(); st.stage = ''; st.shown = PAGE; $('q').value = st.q; draw(); top(); };

  /* ---------- 복사 ---------- */
  let timer;
  const toast = m => { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(timer); timer = setTimeout(() => { $('toast').hidden = true; }, 2600); };
  const copy = async (text, html) => {
    // 표 서식까지 옮기려면 copy 이벤트가 가장 넓게 동작한다
    let ok = false;
    const put = e => { e.preventDefault(); e.clipboardData.setData('text/plain', text); if (html) e.clipboardData.setData('text/html', html); ok = true; };
    document.addEventListener('copy', put);
    try { document.execCommand('copy'); } catch {}
    document.removeEventListener('copy', put);
    if (!ok) { try { await navigator.clipboard.writeText(text); ok = true; } catch {} }
    if (ok) return toast('복사했습니다. 문서에 붙여 넣으세요.');
    $('draft').textContent = text;
    getSelection().selectAllChildren($('draft'));
    toast('자동 복사가 막혀 있습니다. 선택된 문안을 Ctrl+C로 복사하세요.');
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !desk) return;
    const d = b.dataset;
    if (d.p) go(d.p);
    else if (d.q) ask(d.q);
    else if ('stage' in d) { st.stage = d.stage; st.shown = PAGE; draw(); document.querySelector(`[data-stage="${d.stage}"]`)?.focus(); }
    else if (b.id === 'more') { st.shown += PAGE; draw(); }
    else if (d.pick || d.drop) { const k = key(d.pick || d.drop); st.picks = st.picks.includes(k) ? st.picks.filter(x => x !== k) : [...st.picks, k]; save(); drawSide(); }
    else if (d.form) { st.form = d.form; save(); drawSide(); document.querySelector(`[data-form="${d.form}"]`).focus(); }
    else if (b.id === 'copy') { const l = picked(), p = problemOf(l); st.form === 'table' ? copy(tableText(l), tableHtml(l)) : copy(st.form === 'plan' ? plan(l, p) : ppt(l, p)); }
  });
  $('find').addEventListener('submit', e => { e.preventDefault(); if (desk && $('q').value.trim()) ask($('q').value); });
  $('q').addEventListener('input', () => { if (desk && !$('q').value && st.q) { st.q = ''; draw(); } });
  $('navsel').addEventListener('change', e => { if (e.target.value) go(e.target.value); });
  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (desk && desk.problems.some(p => p.id === id)) go(id); });

  const json = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
  Promise.all([json('./desk/desk.json'), json('./desk/cases.json')]).then(([d, c]) => {
    desk = d; all = c;
    const old = load();
    st.picks = old ? old.picks.filter(unkey) : [];
    if (old && FORMS.some(f => f[0] === old.form)) st.form = old.form;
    const id = location.hash.slice(1);
    if (d.problems.some(p => p.id === id)) st.p = id;
    const groups = [...new Set(d.problems.map(p => p.group))];
    $('nav').innerHTML = groups.map(g => `<h3>${esc(g)}</h3>` + d.problems.filter(p => p.group === g).map(p => `<button data-p="${p.id}">${esc(p.name)}</button>`).join('')).join('');
    $('navsel').innerHTML = '<option value="">문제를 고르세요</option>' + d.problems.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
    $('hints').innerHTML = `<span>WTT 생산기술 사례 ${d.meta.count}건</span>` + HINTS.map(h => `<button data-q="${h}">${h}</button>`).join('');
    const n = Object.values(d.cases);
    $('note').textContent = `문제별로 연결한 사례 ${n.length}건 가운데 ${n.filter(x => x.checked).length}건은 핵심 내용을 원문과 대조했습니다. ‘원문 확인 필요’ 표시는 WTT 기사 요약을 그대로 옮겼다는 뜻입니다. 검색에 나오는 ${d.meta.count}건은 WTT 생산기술 브리핑(${d.meta.from} – ${d.meta.to})에서 자동으로 뽑은 것으로, 모두 여기에 해당합니다. 문제 분류와 확인 방법은 제안입니다.`;
    draw();
  }).catch(err => { console.error(err); $('view').textContent = '자료를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.'; });
}
