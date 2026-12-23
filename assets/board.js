/* 기술 판단 보드: board/<호>.json을 읽어 분야별로 표시 */
(function () {
  'use strict';

  var root = document.getElementById('board');
  if (!root) return;

  var GROUPS = [
    { id: '시험', title: '시험', desc: '이번 달에 직접 확인' },
    { id: '검토', title: '검토', desc: '자료와 조건부터 확인' },
    { id: '관찰', title: '관찰', desc: '정해 둔 신호를 기다림' }
  ];
  var params = new URLSearchParams(location.search);
  var state = { area: params.get('area') || 'all', item: '', data: null, issues: [] };

  function esc(s) {
    return String(s == null ? '' : s).replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/[&<>"']/g, function (c) {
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
  var CLASS = { '시험': 'try', '검토': 'check', '관찰': 'watch' };
  var narrow = window.matchMedia('(max-width: 900px)');
  function $(id) { return document.getElementById(id); }
  function byId(id) { return state.data.items.filter(function (i) { return i.id === id; })[0] || null; }
  function mark(i) { return '<i class="board__mark board__mark--' + CLASS[i.judge] + '" aria-hidden="true"></i>'; }

  function tilesHtml() {
    var d = state.data;
    return [{ id: 'all', name: '전체' }].concat(d.areas).map(function (a) {
      var l = d.items.filter(function (i) { return a.id === 'all' || i.areas.indexOf(a.id) !== -1; });
      return '<button type="button" class="board__tile" data-area="' + esc(a.id) + '" aria-pressed="' + (state.area === a.id) + '">' +
        '<span class="board__tile-name">' + esc(a.name) + '</span>' +
        '<span class="board__tile-marks" aria-hidden="true">' + l.map(mark).join('') + '</span>' +
        '<span class="board__tile-count">' + GROUPS.map(function (g) {
          return '<span>' + g.id + ' ' + l.filter(function (i) { return i.judge === g.id; }).length + '</span>';
        }).join('') + '</span></button>';
    }).join('');
  }
  function listHtml() {
    var items = visible();
    return GROUPS.map(function (g) {
      var l = items.filter(function (i) { return i.judge === g.id; });
      if (!l.length) return '';
      return '<section><h2 class="board__group board__group--' + CLASS[g.id] + '"><b>' + g.title + ' ' + l.length + '</b><span>' + g.desc + '</span></h2><ul>' +
        l.map(function (i) {
          return '<li id="' + esc(i.id) + '"><button type="button" class="board__row" data-item="' + esc(i.id) + '">' + mark(i) +
            '<span>' + esc(i.title) + '</span></button></li>';
        }).join('') + '</ul></section>';
    }).join('');
  }
  function detailHtml(i) {
    return '<p class="board__kicker"><b class="board__chip board__chip--' + CLASS[i.judge] + '">' + esc(i.judge) + '</b>' + esc(areaNames(i)) + '</p>' +
      '<div class="board__lead"><div><h2>' + esc(i.title) + '</h2><p>' + esc(i.reason) + '</p></div>' +
      (i.figure ? '<p class="board__figure"><strong>' + esc(i.figure.value) + '</strong><span>' + esc(i.figure.label) + '</span></p>' : '') + '</div>' +
      '<div class="board__plan"><section><h3>이번 달 할 일</h3><p class="board__action">' + esc(i.action) + '</p><ol>' +
      i.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>' +
      '<dl><dt>완료 기준(안)</dt><dd>' + esc(i.pass) + '</dd><dt>멈추거나 빼는 기준(안)</dt><dd>' + esc(i.stop) + '</dd>' +
      '<dt>필요 자원</dt><dd>' + esc(i.effort) + '</dd><dt>다시 판단할 때</dt><dd>' + esc(i.signal) + '</dd></dl></div>' +
      '<div class="board__ground"><section><h3>판단 근거</h3><ul>' + i.facts.map(function (f) {
        return '<li>' + esc(f.text) + '<span class="board__src"><a href="' + esc(safeUrl(f.url)) +
          '" target="_blank" rel="noopener noreferrer">' + esc(f.source) + '</a> ' + esc(f.date) + ' · ' + esc(f.kind) +
          (f.checked ? '' : ' · 원문 미확인') + ' · <a href="./article.html?slug=' + encodeURIComponent(f.wtt) + '">WTT 기사</a></span></li>';
      }).join('') + '</ul></section><section><h3>아직 모르는 것</h3><p>' + esc(i.limit) + '</p></section></div>' +
      '<div class="board__actions"><button type="button" class="board__primary" data-memo="' + esc(i.id) + '">검토안 문안 복사</button>' +
      '<button type="button" data-reply="' + esc(i.id) + '">팀 의견 회신 양식 복사</button></div>';
  }
  function askHtml() {
    var a = area(state.area);
    return '<p><b>' + (a ? esc(a.name) + ' 회의 질문' : '팀 회의에서 쓰는 방법') + '</b>' +
      (a ? esc(a.question) : '담당 분야를 고르고, 회의 질문에 답한 뒤, 시험할 항목 하나를 정합니다. 10분이면 충분합니다.') + '</p>' +
      '<div class="board__actions"><button type="button" data-print>' + (a ? '이 분야 인쇄' : '전체 인쇄') + '</button>' +
      '<button type="button" data-link>이 화면 주소 복사</button></div>';
  }
  function chartHtml() {
    var d = state.data;
    var l = d.items.slice().sort(function (a, b) { return b.mentions - a.mentions; });
    var tests = l.filter(function (i) { return i.judge === '시험'; });
    var hi = Math.max.apply(null, tests.map(function (i) { return i.mentionShare; }));
    return '<div class="board__story"><h2>많이 나온 기술과 먼저 시험할 기술은 다릅니다</h2>' +
      '<div class="board__pair"><p><strong>' + l[0].mentionShare + '%</strong>' + esc(l[0].title) + '<span>판단: ' + esc(l[0].judge) + '</span></p>' +
      '<p><strong>' + hi + '% 이하</strong>시험으로 고른 ' + tests.length + '건 모두<span>판단: 시험</span></p></div>' +
      '<p class="board__note">WTT 기사 ' + d.basis.articles + '건(' + esc(d.basis.from) + '부터 ' + esc(d.basis.to) +
      '까지) 가운데 기술별 핵심 단어가 나온 비율입니다. 보도량을 보는 참고치이며 기술 성숙도를 뜻하지 않습니다.</p></div>' +
      '<ul class="board__bars">' + l.map(function (i) {
        var pct = i.mentionShare < 1 && i.mentions ? '1% 미만' : i.mentionShare + '%';
        return '<li class="board__bar--' + CLASS[i.judge] + '" title="' + esc(i.title + ': ' + d.basis.articles + '건 중 ' + i.mentions + '건') + '"><span class="board__bar-name">' + esc(i.title) +
          '</span><span class="board__bar-judge">' + esc(i.judge) + '</span><span class="board__track"><i style="width:' + (i.mentions / d.basis.articles * 100).toFixed(1) + '%"></i></span><b>' + pct + '</b></li>';
      }).join('') + '</ul>';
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
  /* 넓은 화면은 오른쪽 상세 영역, 좁은 화면은 선택한 항목 바로 아래에 상세를 둔다 */
  function placeDetail() {
    var pane = $('board-detail'), item = byId(state.item);
    root.querySelectorAll('[data-item]').forEach(function (b) {
      var on = b.getAttribute('data-item') === state.item;
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      if (narrow.matches) b.setAttribute('aria-expanded', String(on)); else b.removeAttribute('aria-expanded');
    });
    pane.hidden = !item;
    if (item) pane.innerHTML = detailHtml(item);
    if (narrow.matches && item) $(item.id).appendChild(pane);
    else $('board-main').appendChild(pane);
  }
  function renderList() {
    var items = visible();
    if (!items.some(function (i) { return i.id === state.item; })) state.item = narrow.matches ? '' : items[0].id;
    $('board-main').appendChild($('board-detail'));
    $('board-tiles').innerHTML = tilesHtml();
    $('board-ask').innerHTML = askHtml();
    $('board-list').innerHTML = listHtml();
    $('board-print').innerHTML = printHtml();
    placeDetail();
  }
  function keepUrl() { try { history.replaceState(null, '', pageUrl(state.item)); } catch (err) {} }
  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!byId(id)) return;
    if (!visible().some(function (i) { return i.id === id; })) state.area = 'all';
    state.item = id;
    renderList();
    (narrow.matches ? $(id) : $('board-work')).scrollIntoView();
  }
  function render() {
    var d = state.data;
    if (state.area !== 'all' && !area(state.area)) state.area = 'all';
    $('board-lead').innerHTML = '기술 ' + d.items.length + '건을 ' + GROUPS.map(function (g) {
      return '<b>' + g.id + ' ' + d.items.filter(function (i) { return i.judge === g.id; }).length + '</b>';
    }).join(', ') + '건으로 나눴습니다. 담당 분야를 고르면 이번 달 할 일이 나옵니다.';
    $('board-meta').innerHTML = (state.issues.length > 1
      ? '<select id="board-issue" aria-label="호 선택">' + state.issues.map(function (x) {
          return '<option value="' + esc(x.id) + '"' + (x.id === d.issue ? ' selected' : '') + '>' + esc(x.label) + '</option>';
        }).join('') + '</select>' : esc(d.label)) + ' · ' + esc(d.published) + ' 게시';
    $('board-top').innerHTML = '<h2>이번 달 먼저 할 일</h2><ul>' + d.top.map(function (id) {
      var i = byId(id);
      return '<li><a href="#' + esc(id) + '"><em' + (i.urgent ? ' class="is-urgent"' : '') + '>' + esc(i.tag || i.judge) + '</em><strong>' + esc(i.action) + '</strong><span>' + esc(i.title) + '</span></a></li>';
    }).join('') + '</ul>';
    $('board-body').innerHTML = '<div class="board__screen">' +
      '<div class="board-wrap" id="board-work"><div id="board-tiles" class="board__tiles" role="group" aria-label="업무 분야"></div>' +
      '<div id="board-ask" class="board__ask"></div>' +
      '<div id="board-main" class="board__main"><div id="board-list" class="board__list"></div><article id="board-detail" class="board__detail"></article></div></div>' +
      '<div class="board__band"><div class="board-wrap board__chart">' + chartHtml() + '</div></div>' +
      '<div class="board-wrap board__notes"><section><h2>지난 호와 달라진 판단</h2>' + d.changes.map(function (c) { return '<p>' + esc(c.text) + '</p>'; }).join('') + '</section>' +
      '<section><h2>읽는 기준</h2><p>판단과 할 일, 완료 기준은 공개 자료를 바탕으로 만든 제안입니다. 수치 기준은 각 팀의 공정과 사내 기준에 맞게 조정해 주세요. 근거의 수치는 대부분 업체 발표이므로 의사결정 전에 원문을 확인해 주세요.</p></section></div>' +
      '</div><div id="board-print" class="board__print"></div><div id="board-toast" class="board__toast" role="status" hidden></div>';
    renderList();
    openHash();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-area')) {
      state.area = b.getAttribute('data-area');
      state.item = '';
      renderList();
      keepUrl();
      root.querySelector('[data-area="' + state.area + '"]').focus();
    } else if (b.hasAttribute('data-item')) {
      var id = b.getAttribute('data-item');
      state.item = narrow.matches && state.item === id ? '' : id;
      placeDetail();
      keepUrl();
      if (narrow.matches && state.item) $(id).scrollIntoView();
    } else if (b.hasAttribute('data-memo')) copy(memo(byId(b.getAttribute('data-memo'))), b);
    else if (b.hasAttribute('data-reply')) copy(reply(byId(b.getAttribute('data-reply'))), b);
    else if (b.hasAttribute('data-link')) copy(pageUrl(state.item), b);
    else if (b.hasAttribute('data-print')) window.print();
  });
  root.addEventListener('click', function (e) {
    var a = e.target.closest('#board-top a');
    if (a && a.hash === location.hash) { e.preventDefault(); openHash(); }
  });
  root.addEventListener('change', function (e) {
    if (e.target.id === 'board-issue') load(e.target.value);
  });
  narrow.addEventListener('change', function () { if (state.data) renderList(); });
  window.addEventListener('hashchange', function () { if (state.data) openHash(); });

  function getJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function fail(err) {
    console.error(err);
    document.getElementById('board-lead').textContent = '보드를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.';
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
