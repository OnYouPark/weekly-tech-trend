/* 기술 판단 보드: board/<호>.json을 읽어 분야별로 표시 */
(function () {
  'use strict';

  var root = document.getElementById('board');
  if (!root) return;

  var GROUPS = [
    { id: '시험', title: '시험', desc: '작은 비용으로 이번 달에 직접 확인할 수 있는 기술' },
    { id: '검토', title: '검토', desc: '업체 자료나 사내 조건을 먼저 확인할 기술' },
    { id: '관찰', title: '관찰', desc: '지금은 투자하지 않고 정해 둔 신호를 기다릴 기술' }
  ];
  var params = new URLSearchParams(location.search);
  var state = { area: params.get('area') || 'all', data: null, issues: [] };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//.test(u || '') ? u : '#'; }
  function area(id) {
    return state.data.areas.filter(function (a) { return a.id === id; })[0] || null;
  }
  function areaNames(item) {
    return item.areas.map(function (id) { return (area(id) || {}).name; }).filter(Boolean).join(', ');
  }
  function visible() {
    return state.data.items.filter(function (i) {
      return state.area === 'all' || i.areas.indexOf(state.area) !== -1;
    });
  }
  function pageUrl(itemId) {
    var u = new URL(location.href);
    u.hash = itemId || '';
    u.search = '';
    if (state.area !== 'all') u.searchParams.set('area', state.area);
    if (state.issues[0] && state.data.issue !== state.issues[0].id) u.searchParams.set('issue', state.data.issue);
    return u.href;
  }

  /* ---------- 복사 문안 ---------- */
  function memo(i) {
    var lines = [
      '제목: ' + i.title + ' ' + i.judge + ' 추진(안)', '',
      '1. 목적', '- ' + i.action, '',
      '2. 추진 배경 및 개요', '- ' + i.reason
    ];
    i.facts.forEach(function (f) { lines.push('- ' + f.text + ' (' + f.source + ', ' + f.date + ')'); });
    lines.push('- 유의사항: ' + i.limit, '', '3. 주요 내용');
    i.steps.forEach(function (s, n) { lines.push('  ' + (n + 1) + ') ' + s); });
    lines.push('- 완료 기준(안): ' + i.pass, '- 중단·제외 기준(안): ' + i.stop, '',
      '4. 예상 소요 자원 및 비용', '- ' + i.effort, '- 금액: [견적 확인 후 기입]', '',
      '5. 일정 및 담당', '- [담당 팀 / 담당자 / 시작일 / 완료일 기입]', '',
      '6. 참고', '- ' + pageUrl(i.id));
    i.facts.forEach(function (f) { lines.push('- ' + f.url); });
    return lines.join('\n');
  }
  function reply(i) {
    return ['[기술 판단 보드 회신] ' + i.title, '현재 판단: ' + i.judge,
      '우리 팀 의견: (동의 / 상향 / 하향)', '이유: ', '시험 가능한 대상(금형·라인·설비): ', '담당자: ',
      pageUrl(i.id)].join('\n');
  }
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('board-toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2500);
  }
  function copy(text, btn) {
    function manual() {
      var holder = btn.parentNode.parentNode;
      var box = holder.querySelector('.board__copybox');
      if (!box) {
        box = document.createElement('textarea');
        box.className = 'board__copybox';
        box.setAttribute('aria-label', '복사할 문안');
        holder.appendChild(box);
      }
      box.value = text; box.focus(); box.select();
      toast('자동 복사가 막혀 있습니다. 선택된 문안을 직접 복사해 주세요.');
    }
    if (!navigator.clipboard) { manual(); return; }
    navigator.clipboard.writeText(text).then(function () { toast('복사했습니다.'); }, manual);
  }

  /* ---------- 화면 ---------- */
  function itemHtml(i) {
    return '<details class="board__item" id="' + esc(i.id) + '"><summary>' +
      '<span class="board__name">' + esc(i.title) + '</span>' +
      '<span class="board__reason">' + esc(i.reason) + '</span></summary>' +
      '<div class="board__body">' +
      '<h3>이번 달 할 일: ' + esc(i.action) + '</h3><ol>' +
      i.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<dl><dt>완료 기준</dt><dd>' + esc(i.pass) + '</dd>' +
      '<dt>중단·제외</dt><dd>' + esc(i.stop) + '</dd>' +
      '<dt>필요 자원</dt><dd>' + esc(i.effort) + '</dd>' +
      '<dt>재판정 신호</dt><dd>' + esc(i.signal) + '</dd>' +
      '<dt>관련 분야</dt><dd>' + esc(areaNames(i)) + '</dd></dl>' +
      '<h3>판단 근거</h3><ul>' + i.facts.map(function (f) {
        return '<li>' + esc(f.text) + ' <span class="board__src"><a href="' + esc(safeUrl(f.url)) +
          '" target="_blank" rel="noopener noreferrer">' + esc(f.source) + '</a>, ' + esc(f.date) + ', ' + esc(f.kind) +
          (f.checked ? '' : ', 원문 미확인') + ' · <a href="./article.html?slug=' + encodeURIComponent(f.wtt) + '">WTT 기사</a></span></li>';
      }).join('') + '</ul>' +
      '<h3>아직 모르는 것</h3><p>' + esc(i.limit) + '</p>' +
      '<div class="board__actions"><button type="button" data-memo="' + esc(i.id) + '">검토안 문안 복사</button>' +
      '<button type="button" data-reply="' + esc(i.id) + '">팀 의견 회신 양식 복사</button></div>' +
      '</div></details>';
  }
  function listHtml() {
    var items = visible(), a = area(state.area), h = '';
    h += '<div class="board__question"><strong>' + (a ? esc(a.name) + ' 회의 질문' : '분야를 고르면 해당 항목과 회의 질문이 나옵니다') + '</strong>' +
      '<p>' + (a ? esc(a.question) : '팀 회의 10분이면 충분합니다. 질문에 답하고, 시험할 항목 하나만 정하면 됩니다.') + '</p>' +
      '<div class="board__actions"><button type="button" data-print>' + (a ? '이 분야 한 장으로 인쇄' : '전체 인쇄') + '</button>' +
      '<button type="button" data-link>이 화면 주소 복사</button></div></div>';
    GROUPS.forEach(function (g) {
      var l = items.filter(function (i) { return i.judge === g.id; });
      h += '<section class="board__group"><h3>' + g.title + ' ' + l.length + '건</h3><p>' + g.desc + '</p>' +
        (l.length ? l.map(itemHtml).join('') : '<p class="board__note">이 분야에는 해당 항목이 없습니다.</p>') + '</section>';
    });
    return h;
  }
  function chartHtml() {
    var d = state.data;
    var l = d.items.slice().sort(function (a, b) { return b.mentions - a.mentions; });
    var max = l[0].mentions || 1;
    var tests = l.filter(function (i) { return i.judge === '시험'; });
    var hi = Math.max.apply(null, tests.map(function (i) { return i.mentionShare; }));
    return '<h2>많이 나온 기술과 먼저 시험할 기술은 다릅니다</h2>' +
      '<p>WTT 기사 ' + d.basis.articles + '건 가운데 ‘' + esc(l[0].title) + '’ 관련 단어는 ' + l[0].mentionShare +
      '%에 나왔지만 판단은 ' + esc(l[0].judge) + '입니다. 시험으로 고른 ' + tests.length + '건은 모두 ' + hi + '% 이하였습니다.</p>' +
      '<div class="board__legend"><span><i class="board__bar--go"></i>시험</span><span><i class="board__bar"></i>검토·관찰</span></div>' +
      '<ul class="board__bars">' + l.map(function (i) {
        var pct = i.mentionShare < 1 && i.mentions ? '1% 미만' : i.mentionShare + '%';
        return '<li title="' + esc(i.title + ': ' + d.basis.articles + '건 중 ' + i.mentions + '건') + '"><span class="board__bars-label"><b>' + esc(i.judge) + '</b>' + esc(i.title) + '</span>' +
          '<span class="board__track"><span class="board__bar' + (i.judge === '시험' ? ' board__bar--go' : '') +
          '" style="width:' + (i.mentions / max * 78).toFixed(1) + '%"></span><span>' + pct + '</span></span></li>';
      }).join('') + '</ul>' +
      '<p class="board__note">' + esc(d.basis.from) + '부터 ' + esc(d.basis.to) + '까지 게시한 기사에서 기술별 핵심 단어가 한 번 이상 나온 비율입니다. 보도량의 참고치이며 기술 성숙도를 뜻하지 않습니다.</p>';
  }
  function printHtml() {
    var a = area(state.area), items = visible(), d = state.data;
    return '<h1>기술 판단 보드: ' + (a ? esc(a.name) : '전체') + '</h1><p>' + esc(d.label) + ' · 기준일 ' + esc(d.basis.to) + '</p>' +
      (a ? '<h2>회의 질문</h2><p>' + esc(a.question) + '</p>' : '') +
      '<h2>항목별 판단과 이번 달 할 일</h2><table><thead><tr><th style="width:12%">판단</th><th style="width:22%">기술</th><th style="width:32%">이번 달 할 일</th><th>완료 기준(안)</th></tr></thead><tbody>' +
      items.map(function (i) {
        return '<tr><td>' + esc(i.judge) + '</td><td>' + esc(i.title) + '</td><td>' + esc(i.action) + '</td><td>' + esc(i.pass) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h2>우리 팀 결정</h2><p>시험할 항목: ____________________  담당: ____________  완료일: ____________</p>' +
      '<p>근거와 출처: ' + esc(pageUrl()) + '</p>';
  }
  function renderList() {
    document.getElementById('board-list').innerHTML = listHtml();
    document.getElementById('board-print').innerHTML = printHtml();
    root.querySelectorAll('[data-area]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-area') === state.area));
    });
  }
  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id || !state.data.items.some(function (i) { return i.id === id; })) return;
    var el = document.getElementById(id);
    if (!el) { state.area = 'all'; renderList(); el = document.getElementById(id); }
    el.open = true;
    el.scrollIntoView();
  }
  function render() {
    var d = state.data;
    if (state.area !== 'all' && !area(state.area)) state.area = 'all';
    var by = {};
    d.items.forEach(function (i) { by[i.id] = i; });
    root.innerHTML = '<div class="board__screen">' +
      '<p class="board__meta">' + (state.issues.length > 1
        ? '<label>호 선택 <select class="board__issue" id="board-issue">' + state.issues.map(function (x) {
            return '<option value="' + esc(x.id) + '"' + (x.id === d.issue ? ' selected' : '') + '>' + esc(x.label) + '</option>';
          }).join('') + '</select></label>'
        : esc(d.label)) + ' · ' + esc(d.published) + ' 게시 · 기술 ' + d.items.length + '건</p>' +
      '<h2>이번 달 먼저 할 일</h2><ul class="board__top">' + d.top.map(function (id) {
        var i = by[id];
        return '<li><a href="#' + esc(id) + '">' + esc(i.action) + '</a><span>' + esc(i.reason) + '</span></li>';
      }).join('') + '</ul>' +
      '<h2>분야별 판단</h2><div class="board__areas" role="group" aria-label="업무 분야">' +
      '<button type="button" data-area="all">전체</button>' + d.areas.map(function (a) {
        return '<button type="button" data-area="' + esc(a.id) + '">' + esc(a.name) + '</button>';
      }).join('') + '</div><div id="board-list"></div>' + chartHtml() +
      '<h2>지난 호와 달라진 판단</h2><ul>' + d.changes.map(function (c) { return '<li>' + esc(c.text) + '</li>'; }).join('') + '</ul>' +
      '<h2>읽는 기준</h2><p>판단과 할 일, 완료 기준은 공개 자료를 바탕으로 만든 제안입니다. 수치 기준은 각 팀의 공정과 사내 기준에 맞게 조정해 주세요. 근거의 수치는 대부분 업체가 직접 발표한 값이며, 의사결정 전에 원문 확인이 필요합니다.</p>' +
      '</div><div id="board-print" class="board__print"></div><div id="board-toast" class="board__toast" role="status" hidden></div>';
    renderList();
    openHash();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    function find(id) { return state.data.items.filter(function (i) { return i.id === id; })[0]; }
    if (b.hasAttribute('data-area')) {
      state.area = b.getAttribute('data-area');
      renderList();
      try { history.replaceState(null, '', pageUrl()); } catch (err) {}
    } else if (b.hasAttribute('data-memo')) copy(memo(find(b.getAttribute('data-memo'))), b);
    else if (b.hasAttribute('data-reply')) copy(reply(find(b.getAttribute('data-reply'))), b);
    else if (b.hasAttribute('data-link')) copy(pageUrl(), b);
    else if (b.hasAttribute('data-print')) window.print();
  });
  root.addEventListener('change', function (e) {
    if (e.target.id === 'board-issue') load(e.target.value);
  });
  window.addEventListener('hashchange', function () { if (state.data) openHash(); });

  function getJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function fail(err) {
    console.error(err);
    root.innerHTML = '<p class="notice">보드를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.</p>';
  }
  function load(id) {
    return getJson('./board/' + encodeURIComponent(id) + '.json').then(function (d) { state.data = d; render(); }).catch(fail);
  }
  getJson('./board/index.json').then(function (x) {
    state.issues = x.issues;
    var want = params.get('issue');
    var ok = x.issues.some(function (i) { return i.id === want; });
    return load(ok ? want : x.issues[0].id);
  }).catch(fail);
})();
