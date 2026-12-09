---
title: 생산기술 신규기술 브리핑 - 2026년 12월 2주차
date: 2026-12-09
type: production
period: 2026년 12월 2주차
tags: [현대차 울산EV공장, LinkerBot, FactoryTalk Conductor, 디밀리언, IOWN APN, Geek+ Gino 1, Zeroteach-mQMC, 하모 TRX2]
summary: 사출은 IPF Japan 2026 폐막 후 신규 장비 발표가 확인되지 않은 가운데 디밀리언이 생산계획 수립·금형 교체 일정·사출조건 조정 제안을 MES 상위에서 묶은 사출 특화 AI 에이전트 플랫폼을 공개했고, 직전 호 미확인이던 스타세이키 LM 클래스별 가반·사이클, 하모 초대형 취출로봇 TRX2 사양, 니치에츠 무인 금형교환 Zeroteach-mQMC의 ±0.5 mm 도킹이 공식 자료로 확인됨. 로봇은 현대차 울산EV공장이 섀시 결합·하부 볼트 체결·모듈 장착 로봇화로 의장 조립 자동화율 43.3%를 제시하고, 继巧智能(继峰·LinkerBot 합작)은 덱스터러스 핸드 양팔 로봇을 자동차 시트 커버 봉제 스테이션에 2교대로 투입해 수작업 대비 생산량 30% 증가를 밝혔으며, Rockwell·NVIDIA는 미세조정 Nemotron과 격리 런타임 OpenShell로 엣지 산업용 PC에서 PLC 코드를 오프라인 생성하는 에이전트를 시연함
---

# 생산기술 신규기술 브리핑 - 2026년 12월 2주차

> 2026-12-03 – 2026-12-09 사출성형·로봇제조 신규 기술 변화

이번 주 사출은 IPF Japan 2026(12-01 – 12-05, 마쿠하리 멧세)이 폐막했으나, 12-09 기준 출품사가 성형 실연의 효과 수치나 신제품 판매 개시를 새로 발표한 사례는 확인되지 않았다. 기간 내 신규는 국내 SW 전시회에서 공개된 사출 특화 AI 에이전트 1건이다. 대신 직전 호가 넘긴 확인 필요 항목 가운데 취출로봇 가반·사이클, 초대형 취출로봇 사양, 무인 금형교환 도킹 정밀도, 금형 냉각수 열회수 COP가 업체 공식 자료로 채워졌고, 직전 호의 무인 금형교환 장치 개발사 표기를 바로잡았다. 로봇은 완성차 신공장의 의장 공정 로봇화 수치(현대차 울산EV공장), 자동차 시트 부품사의 덱스터러스 핸드 실라인 투입(继巧智能), 엣지 오프라인 PLC 코드 생성 에이전트(Rockwell·NVIDIA), 원거리 클라우드 PLC 응답 실증(NTT·도시바)이 나왔다. RoboNext 2026(12-02 – 12-04, 인텍스 오사카)에서는 티칭리스 AI 피킹·모바일 매니퓰레이터·커넥터 삽입 데모가 이어졌고, 중국 공업정보화부는 휴머노이드 강제성 국가표준 9건 제정 계획에 대한 의견을 12-03 – 12-09 받았다. 확인한 EOAT 업체(SCHUNK·OnRobot·Robotiq) 뉴스룸에는 기간 내 신제품이 없었다.

## 금주 핵심 요약

### 사출성형기술

**[디밀리언(DMILLION)] 사출 공정 특화 AI 에이전트 플랫폼 — 주문 입력부터 설비 배정·금형 교체 일정·작업지시 발행까지 에이전트가 계획을 세우고, 사출조건 조정값 제안은 데이터 축적 단계**

- 확인 내용: 12-02 – 12-04 코엑스에서 열린 '제11회 대한민국 소프트웨어대전(AI x SoftWave 2026)'에서 공개했다. 주문을 입력하면 생산능력·재고·설비·금형 상태를 종합해 계획을 세우고, 설비 배정·자재 준비·금형 교체 일정을 조율한 뒤 작업지시서를 발행한다. 최종 승인은 담당자가 한다. 업무 에이전트 19개와 오케스트레이션 에이전트 5개(영역별 4개, 총괄 1개)로 구성되며, 업체 측은 MES 직접 조회로 계획 수립 시간이 3–4시간에서 수 분으로 줄었다고 밝혔다. 사출조건은 현장 암묵지를 정형화해 RAG(검색증강생성)로 참조하고, 비전으로 미성형 등 불량을 탐지해 조정값을 제안하는 기능은 데이터를 쌓는 단계다. EXAONE을 제조용으로 미세조정했고, 수요기업 데이터 축적을 거쳐 2027년 제조 공정 전반을 대상으로 상용화할 계획이다.
- 관련 근거: [산업일보 (한국어), 2026-12-04](https://kidd.co.kr/news/248385) [업계 분석]. 업체 공식 자료는 확인하지 못했다.
- 기존 대비 변화: 지금까지 다룬 사출 AI는 성형기 내장 조건 보정(시바우라기계·닛세이·JSW, 직전 호)이나 셀 단위 비전 폐루프(Krevera, 11-11 호)처럼 설비 단위였다. 이 플랫폼은 MES 상위 계층에서 납기·설비 배정·금형 교체 일정과 조건 최적화를 함께 다룬다. 조건 조정은 제안 단계이며 성형기 자동 반영(폐루프) 언급은 없다.
- 생산기술 시사점: 다품종 사출 공장에서 계획의 실제 제약은 금형 교체 횟수와 사출기–금형 매칭이다. 에이전트 계획의 품질은 금형 보전 이력·설비 가동 상태·재고 데이터의 정합성에 달려 있어, 도입 전 기준정보(금형–설비 매칭, 표준 셋업 시간) 정비가 선행돼야 한다. 비전 불량 판정에서 조건 조정 제안으로 가려면 불량 유형과 공정 변수의 대응 관계 검증이 필요하고, 성형기 측 샷 단위 보정과의 역할 분담도 정해야 한다.
- 적용 수준: 전시 데모(수요기업 데이터 축적 병행). 분류는 신규
- 확인 필요: 도입 수요기업 수·업종, 연동 대상 성형기·MES 범위, 계획 시간 단축의 측정 조건, 조건 제안 정확도와 자동 반영 여부, 상용화 형태

이 밖에 직전 호 확인 필요 항목이던 스타세이키 LM 클래스별 가반·사이클, 하모 TRX2 사양, 니치에츠 Zeroteach-mQMC 도킹 정밀도(개발사 정정), 시바우라기계 열회수 히트펌프 COP가 공식 자료로 확인됐다. 게시일이 모두 기간 밖이어서 아래 상세에 보완 항목으로 정리했다.

### 로봇제조기술

**[현대자동차] 울산EV공장 — 의장 조립 자동화율 43.3%(다른 공장 약 20%), 섀시 결합·하부 볼트 체결·도어 힌지·FEM 장착 로봇화, 차체 15 ㎛ 결함 비전 검사 양산 적용**

- 확인 내용: 12-03 준공식을 열었다. 총 투자 약 2조 6,000억 원, 연간 최대 20만 대 규모이며 2026-10부터 GV90을 양산 중이다. 공식 영상 자료 기준 공정 기술은 고정밀 서보 프레스(외판 곡면 성형), 알루미늄·스틸 이종소재 접합과 15 ㎛ 수준 미세 결함 비전 검사(차체), 저온 경화형 도료(도장, 온실가스 최대 40% 감축), 밀폐형 롤러 검사(최종)다. 현장 취재 보도에 따르면 차체와 섀시를 결합하는 풀 섀시 매리지에 데킹 로봇 4대·볼트 체결 로봇 8대가 투입돼 작업자가 차체 하부를 올려다보며 하던 체결을 로봇이 맡고, 코치도어용 듀얼모션 도어 힌지와 프런트 엔드 모듈(FEM) 장착도 자동화됐다. AGV는 의장 79대·차체 44대이며, AMR이 리어 글라스 같은 대형 부품을 팔레트 단위로 공정까지 운반하고 빈 팔레트를 회수한다. 차체 층간 이송도 드롭 리프트 대신 AGV가 맡는다. 도어 트림 장착·엠블럼 부착·최종 점검은 작업자 몫이다. 현대차는 이 공장의 제조 기술을 국내외 생산거점으로 넓힐 계획이라고 밝혔다.
- 관련 근거: [현대자동차그룹 HMG TV (한국어), 2026-12-08](https://www.hyundaimotorgroup.com/ko/tv/hyundai-motor-company-ulsan-ev-plant-opening-ceremony) [공식 발표] / [연합뉴스(한민족센터 게재) (한국어), 2026-12-03](https://www.koreancenter.or.kr/news/articleView.html?idxno=1449149) [2차 인용] / [머니투데이 (한국어), 2026-12-04](https://mt.co.kr/industry/2026/12/04/2026120318441945471) [2차 인용]
- 기존 대비 변화: 완성차 공장 자동화는 프레스·차체·도장에 집중되고 의장은 수작업 비중이 높았다. 이 공장은 하부 체결·섀시 결합·모듈 장착을 로봇으로, 부품 공급과 차체 이송을 AGV·AMR로 바꿔 의장 자동화율을 다른 공장의 2배 수준으로 올렸다(현대차 설명). 머니투데이는 차체공장 로봇 546대, 하부 볼트 체결의 협동로봇 적용, 1·2열 시트 로봇 장착, 도어 내측 94개소의 작업자 확인 후 카메라 재검사를 함께 보도했으나 공식 자료로는 확인되지 않았다.
- 생산기술 시사점: 의장 공정의 로봇 장착이 늘면 FEM·도어 힌지·시트 같은 모듈 부품에 로봇 파지 기준면, 체결부 위치 공차, 공급 자세 일관성 요구가 커진다. 대형 부품이 팔레트 단위 AMR로 공급되면 납입 용기 규격과 공용기 회수 흐름도 물류 자동화 기준에 맞춰야 한다. 로봇 체결 뒤 작업자 확인과 카메라 재검사를 겹치는 분담 구조는 혼류 라인을 단계적으로 자동화할 때 참고할 수 있는 방식이다.
- 적용 수준: 양산. 분류는 신규 적용사례
- 확인 필요: 로봇 공급사·기종, 협동로봇 적용 범위(보도 간 표현 차이), 15 ㎛ 비전 검사 대상·공급사, 자동화율 산정 기준, 라인 UPH

**[继巧智能(继峰股份·LinkerBot 합작)] 덱스터러스 핸드 양팔 로봇 — 자동차 시트 커버 패턴 봉제 스테이션 실라인 2교대 투입, 수작업 대비 생산량 30% 증가 제시**

- 확인 내용: LinkerBot(灵心巧手)은 12-07 합작사 继巧智能을 통해 덱스터러스 조작 기술을 자동차 시트 생산 실라인에 배치했다고 밝혔다. 표준 스테이션의 패턴 봉제기(花样机)를 2교대로 운용하며 생산량이 수작업 대비 30% 높고, 표준 조건·검증 배치에서 수율 100%라고 했다. 촉각 센싱·힘 제어·VLA(Vision-Language-Action) 모델을 결합해 양팔이 넓은 원단을 펴고 여러 점을 정밀 위치결정한다. 앞서 11-25 기관투자자 설명에서는 면커버 압인·패턴 봉제 2개 공정을 공장에서 3주 연속 시운전해 약 1만 개를 사람 개입 없이 조립했다고 밝혔고, 클립 스트립 봉제는 아직 실험실 강화학습 단계라고 했다. 검증한 핸드·힘 제어·공정 키트를 표준 제품으로 묶어 다른 유연물 산업으로 넓힐 계획이다. 합작사는 2026-06 설립, 등록자본 5,000만 위안이다.
- 관련 근거: [Gasgoo, 2026-12-08](https://autonews.gasgoo.com/articles/news/linkerbot-enters-auto-seat-production-boosting-single-station-output-30-over-manual-labor-2130298307012128768) [2차 인용] / [中国证券报·中证网 (중국어), 2026-11-26](https://www.cs.com.cn/ssgs/01/2026/11/26/detail_2026112610054950.html) [2차 인용]
- 기존 대비 변화: 지금까지 다룬 휴머노이드·체화 로봇의 공장 적용은 강체 부품의 포장·키팅·트레이 투입이었다. 이번 건은 강체 그리퍼로 다루기 어려운 유연물(원단)을 촉각·힘 제어로 펴고 위치결정하는 공정이며, 3주 시운전에서 2교대 운용과 생산량 지표 공개로 넘어갔다. 로봇 업체가 아니라 자동차 부품사가 합작사를 세워 자체 라인에 먼저 넣은 구조다.
- 생산기술 시사점: 시트·도어트림 등 내장 부품의 원단·가죽 로딩과 위치결정은 숙련 의존도가 높아 자동화가 늦은 공정이다. 실라인이 변형 패턴·힘 피드백·실패 사례의 학습 데이터원을 겸하는 구조여서, 도입 효과는 원단 로트·사양 변경 때 성능 유지와 재학습 주기로 판단해야 한다. 공개 수치에는 '표준 조건·검증 배치'라는 단서가 붙어 있다.
- 적용 수준: 양산(실라인 2교대 운용, 업체 발표·2차 인용). 분류는 신규 적용사례
- 확인 필요: 적용 스테이션·로봇 대수, 사이클 타임, 핸드 모델·자유도, 수율 산정 기준, LinkerBot 발표 원문

**[Rockwell Automation · NVIDIA] FactoryTalk Conductor 오프라인 PLC 코드 생성 에이전트 — 미세조정 Nemotron과 에이전트 격리 런타임 OpenShell을 엣지 GPU 산업용 PC에서 클라우드 없이 실행**

- 확인 내용: Rockwell은 NVIDIA GTC Washington, D.C.(11-30 – 12-03)에서 산업 AI 관리·배포 SW FactoryTalk Conductor, 자체 미세조정한 NVIDIA Nemotron 오픈 모델, 에이전트 보안 런타임 OpenShell을 결합해 PLC 코드를 생성하는 에이전트를 시연했다. 실행 장비는 NVIDIA RTX Spark 또는 Rockwell ASEM GPU 산업용 PC이며, Studio 5000 Logix Designer와 함께 완전 오프라인으로 동작해 공장 데이터와 코드를 외부 클라우드로 보내지 않는다. OpenShell(CNCF 호스팅)은 에이전트마다 격리 환경을 두고 파일·네트워크·자격증명·시스템 접근을 에이전트 바깥에서 기본 거부(deny-by-default) 방식으로 통제하며, 승인되지 않은 접근 시도를 차단하고 기록한다.
- 관련 근거: [Rockwell Automation 보도자료(PR Newswire 배포, TNGlobal 게재), 2026-12-04](https://technode.global/prnasia/rockwell-automation-demonstrates-secure-fully-offline-agentic-ai-for-industrial-automation-with-nvidia/) [공식 발표] / [NVIDIA Blog, 2026-12-01](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) [공식 발표] / [헬로티 (한국어), 2026-12-08](https://hellot.net/news/article.html?no=117004) [업계 분석]
- 기존 대비 변화: 10-22 발표는 Conductor에서 Nemotron 모델을 쓸 수 있게 한 배포 선택지 확대였다([Rockwell Automation, 2026-10-22](https://www.rockwellautomation.com/en-us/company/news/press-releases/rockwell-automation-expands-factorytalk-conductor-with-nvidia-nemotron-support.html) [공식 발표]). 이번에는 자체 미세조정 모델과 격리 런타임을 붙여 PLC 코드 생성을 현장 엣지 장비에서 오프라인으로 수행하는 구성을 처음 공개했다.
- 생산기술 시사점: 로봇 셀·체결·검사 설비의 PLC 로직 작성 보조를 공장 내부에서 할 수 있어, 설비 사양과 제어 코드의 외부 반출이 제한된 라인에서 AI 도입 장벽이 낮아진다. 권한 통제가 에이전트 밖에서 이뤄지고 시도 기록이 남는 점은 OT 보안 감사 근거가 된다. 생성 코드도 기존 검증 절차(가상시운전·FAT·변경관리)를 그대로 거쳐야 하며, 대상은 Logix 환경으로 한정된다.
- 적용 수준: 전시 데모. 분류는 기존기술 고도화
- 확인 필요: 상용 제공 시점·라이선스, 생성 대상 언어(래더·ST 등)와 지원 컨트롤러 범위, 생성 코드 정확도·검증 지표

## 사출성형기술 상세

### 사출기·금형·소재

핵심 1건(디밀리언)은 위 요약에 정리했다. 우선 조사 업체의 기간 내 기술 발표는 확인되지 않았다.

[직전 호 확인 필요 항목 보완] 게시일은 기간 밖이며, 이번 조사에서 공식 자료로 확인했다.

- 시바우라기계 건조용 열회수(직전 호 '회수율 미공개')는 11-25 신제품 발표에 수치가 있었다. 히트펌프 'サーモループHP'(주부전력·ディグリー 공동 개발)는 금형 냉각 후 15–40 ℃ 온수에서 열을 회수해 2단 열교환으로 최고 80 ℃ 열풍을 만들고 기존 건조기에 후부착한다. COP는 4.0(DHPM-300)·3.2(DHPM-150), 건조 공정 CO2는 전기히터 대비 30–70% 감축(연 6,480 h, 0.443 kg-CO2/kWh 조건 시산), 설치면적 508×606 mm, 참고가 250만·350만 엔(세금·공사비 별도), 2027-01 수주 개시다. 금형 온조 배열을 수지 건조 열원으로 돌리는 구성이어서 효과는 냉각수 환수 온도와 건조 열부하의 시간대가 맞는지에 달려 있다. [시바우라기계 (일본어), 2026-11-25](https://www.shibaura-machine.co.jp/jp/NEWS/product/20261125_3.html) / [별지 자료 PDF (일본어), 2026-11-25](https://www.shibaura-machine.co.jp/documents/jp/News/press/20261125.pdf) [공식 발표]
- 재생재 보정 3사(시바우라기계·닛세이·JSW)의 감지 신호·보정 파라미터·효과 수치는 공식 출품 안내와 사후 보도에서 여전히 확인되지 않았다. JSW QuickAdjust는 보도상 '성형 경험과 무관한 간편 불량 수정 지원'으로만 기술돼 자동 적용 여부가 미확인이며, JSW 공식 페이지는 이번에도 열람하지 못했다. [시바우라기계 IPF 출품 안내 (일본어), 2026-11-25](https://www.shibaura-machine.co.jp/jp/NEWS/product/20261125_1.html) [공식 발표] / [Response.jp (일본어), 2026-11-27](https://response.jp/article/2026/11/27/419508.html) [2차 인용]
- 이데미쓰(Idemitsu) 유럽 PC 건(직전 호 이월 항목)은 신규 그레이드가 아니라 유럽 내 판매 중단이었다. 고객 서한을 근거로 한 보도에 따르면 Tarflon 표준 PC의 최종 주문은 2027-06 말, 최종 납품은 2027-09 말이다. 유럽 생산 거점에서 해당 그레이드를 쓰는 성형품은 대체 그레이드 승인 일정 점검이 필요하다. 공식 발표 원문은 확인하지 못했다. [KunststoffWeb (독일어), 2026-11-23](https://www.kunststoffweb.de/branchen-news/idemitsu_vertrieb_von_polycarbonat_in_europa_wird_eingestellt_t261528) [업계 분석]

[참고] 기간 내 확인했으나 핵심에서 제외한 건

- ENGEL은 표준 자동화를 포함한 사전 구성 사출기(WINTEC e-win·t-win)를 유럽에서 수주 후 4주 안에 납품하는 Ready-to-use 프로그램을 운영하고, victory·e-mac 추가와 단계적 글로벌 확대를 계획한다. Fakuma 2026에서 시작한 공급 방식 변화로 기술 변화는 아니다. [Plastics Today, 2026-12-03](https://www.plasticstoday.com/injection-molding/engel-launches-fast-track-machine-program) [업계 분석]

신규 없음으로 확인: ENGEL(공식 뉴스 최신 12-02 Ready-to-use), ARBURG(최신 12-01 대만 신사옥), 스미토모중기계(12-01 – 12-08 사출 관련 공지 없음), 시바우라기계(제품 뉴스 최신 11-25), 소딕(기술 공지 최신 11-24), 닛세이(12-02 휴일 안내뿐), Haitian(닝보 대형기 공장 1단계 개소는 사업 뉴스), LS엠트론·우진플라임(기간 내 기술 발표 없음), Husky·Mold-Masters·HASCO·Meusburger·Kistler 등 금형·핫러너·센서 업체(검색 기준 기간 내 신규 없음), 사출 소재 업체(신규 그레이드 미확인). KraussMaffei·FANUC·JSW 공식 페이지는 열람하지 못했다.

### 사출자동화·주변장치

기간 내 신규 기술 발표는 확인되지 않았다. 유신정기는 IR 공시, 마쓰이제작소는 IPF 내방 감사 공지(기술 내용 없음)만 올렸다.

[직전 호 확인 필요 항목 보완] 게시일은 기간 밖이며, 이번 조사에서 공식 자료로 확인했다.

**[니치에츠(ニチエツ) · 마쓰이제작소 부스 출품] 무인 금형교환 Zeroteach-mQMC — 개발사 정정, 천장·장치 카메라 듀얼 유도로 티칭 없이 ±0.5 mm 도킹**

- 확인 내용: 직전 호는 이 장치를 마쓰이제작소 제품으로 적었으나, 개발사는 요코하마의 중량물 반송 로봇 업체 니치에츠이며 IPF에서는 마쓰이 부스(6홀 62002)에서 실연을 처음 공개했다. 천장 카메라(광역)와 장치 내 카메라(근접)를 함께 쓰는 듀얼 유도 방식으로 티칭 없이 목표 설비에 ±0.5 mm로 자동 도킹한다(업체 조사, 2026-09 시점). 전륜 구동·전륜 조향 전방향 이동 기구와 곡률 연속(C2) 경로 제어로 정지·절환 없이 주행하고, 수평 유지 기구가 바닥 요철을 흡수해 철판 부설이나 바닥 보수가 필요 없다고 밝혔다. 대형 기계·자동차 부품 업체를 중심으로 제안 중이며 2027년 5세트 수주가 목표다.
- 관련 근거: [니치에츠 보도자료, PR TIMES (일본어), 2026-10-28](https://prtimes.jp/main/html/rd/p/000000009.000157362.html) [공식 발표] / [마쓰이제작소 보도자료, PR TIMES (일본어), 2026-10-20](https://prtimes.jp/main/html/rd/p/000000007.000120178.html) [공식 발표] / [마쓰이제작소 IPF Japan 2026 특설 페이지 (일본어), 2026-12-09 확인](https://matsui.net/lp/ipf2026/) [공식 발표]
- 기존 대비 변화: 같은 업체의 무궤도식 금형교환 대차(MMC 시리즈, 생산 전환 최단 약 10분)는 설비별 위치 티칭이 전제였다. 이번 모델은 카메라 유도로 재티칭을 없애는 쪽으로 바뀌었다.
- 생산기술 시사점: 이동식 QMC의 병목은 주행보다 설비 도킹과 레이아웃 변경 후 재티칭이다. 바닥 개조 없이 기존 공장에 넣을 수 있고 천장 크레인을 쓰는 세로 단취를 대체하면 금형 교환의 안전성과 다품종 전환 시간을 함께 개선할 수 있다. ±0.5 mm가 사출기 측 금형 클램핑·커플러 체결 허용치 안에 드는지가 적용 판단 기준이다.
- 적용 수준: 전시 데모. 분류는 신규(2026-10 발표, 직전 호 개발사 오기 정정)
- 확인 필요: 가반 금형 중량, 대응 사출기 톤수, 사출기 QMC 연동 인터페이스, 1회 교환 시간, 판매 개시, 마쓰이제작소의 판매 역할

- 스타세이키 LM 시리즈(직전 호 핵심)는 특설사이트에 클래스별 사양이 공개됐다. 적용 형체력은 600 클래스 40–150 tf, 800 클래스 100–300 tf, 1200 클래스 200–650 tf이고, 최대 가반은 LM-600S·LMW-600S 5 kg(옵션, 표준 3 kg), LM-800S 8 kg(옵션, 표준 5 kg), LMW-800S 10 kg(옵션, 표준 5 kg), LM-1200S 13 kg(표준), LMW-1200S 18 kg(옵션, 표준 10 kg)이다. 취출 드라이사이클은 0.75 s(LM-800, 부하 5 kg)로, 2026-10 시점 회사 평가 기준의 계산 목표치다. 기존 GX/IX·GXW/IXW VIP 계열의 후계 기종으로 표기됐다. 스트로크와 판매 개시일은 여전히 비공개다. [스타세이키 LM SERIES 특설사이트 (일본어), 2026-12-09 확인](https://takeout-robot.starseiki.biz/) [공식 발표]
- 하모 초대형 취출로봇 TRX2(직전 호 '제품 목록에 없음')는 10-28 웹세미나 리포트(11-04 게시)에 사양이 있었다. TRX2-1500(대상 1,200–2,000 t, 횡주행 최대 4,600 mm, 가반 35 kg), TRX2-2000(1,500–2,500 t, 5,200 mm, 60 kg), TRX2-3000(2,000–4,000 t, 7,000 mm, 100 kg) 3형식이다. 전후 프레임 선단에서 제품을 잡아 상하로 긴 성형품의 프레임 간섭을 피하고, 척용 밸브를 암 선단으로 옮겨 에어 전달 지연을 줄였으며, 흡착 압력 센서 조정부를 작업자 손 높이에 모았다. 2,000 t 이상 대형 내외장 부품 셀에서 대형 EOAT·다캐비티 동시 취출 여지를 넓히는 사양이나 판매 개시일·취출 시간은 미공개다. [하모 웹세미나 리포트 (일본어), 2026-11-04 게시](https://www.injection-molding.jp/report/20261028) [공식 발표]
- 유신정기 IPF 출품(직전 호 '텍스트 없는 PDF로만 공개')은 전문지 기준 6축 자세제어 니퍼 게이트 컷, 자세를 바꾸며 하는 검사·인자, 조립·스톡, 수직 사출기 마그넷 인서트, 외관검사로 구성됐고, 취출 불량이 나도 성형을 멈추지 않는 '논스톱 성형'을 제안했다. 불량품 격리·복귀 로직과 신제품 여부는 미확인이다. [プラスチックス・ジャパン・ドットコム (일본어), 2026-11-29](https://plastics-japan.com/archives/9619) [업계 분석]
- 가와타 Pro Mold Stream 통신 규격, 칸네츠 SCS의 MES·사출기 연계 규격, 세일러 로보프린터 출시 시점은 공식 자료에서 여전히 확인되지 않았다.

[참고] 기간 내·직전 기간 확인했으나 핵심에서 제외한 건

- WITTMANN 수직 사출기 VM 210, 3스테이션 로터리 테이블, W832 리니어 로봇 2대로 구성한 독일 Hugo Stiehl의 셀은 PP 로프 12가닥을 공급·절단해 금형에 넣고 양단에 PP 클립을 인서트 성형한 뒤 카메라 전수검사와 박스 투입까지 자동으로 처리해 연 900만 개를 생산한다. 로프·클립 모두 PP인 단일 소재 구조다. 직전 호 기간 게재분으로 사이클 타임은 미공개다. [Plastech, 2026-12-02](https://www.plastech.pl/en/news/hugo-stiehl-automates-handle-production-with-wittmann-23097) [업계 분석]
- 스타세이키는 12-01 고객지원 특설사이트를 열어 알람 번호·증상별 대처법 검색, 정비 영상, 기계 상태·소모부품 일괄 진단 서비스를 안내하고, 문의 상위 5건(AT 벨트 열화, 솔레노이드 밸브 불량, SPC-18 전자 서멀 이상, MS-NET 통신 에러, 앱소 원점 미설정)을 공개했다. 11-25에는 구형 취출기에 탑재된 미쓰비시전기 서보(MR-J2/MR-J2S)의 부품 공급·수리 종료를 공지했다. 취출로봇 예방보전 점검 항목과 구형 기체의 수리 불가 리스크 점검에 쓸 수 있는 자료다. [스타세이키 (일본어), 2026-12-01](https://starseiki.biz/news/20261201-879/) [공식 발표]
- Automation World 기고는 미국 AtlasIED가 사출을 포함한 자동 라인 10개에 설비 컨트롤러 연동 알림(1분 반복, 30분 후 감독자·1시간 후 공장장 에스컬레이션)을 적용한 사례를 소개했다. 사출에서 20분 정지가 재가동 리셋까지 포함해 1–1.5시간 손실로 커지던 문제를 다뤘으나, 알림 SW 업체 CEO 기고이고 정량 효과가 없다. [Automation World, 2026-12-02](https://www.automationworld.com/factory/digital-transformation/news/55422635/closing-the-alerting-gap-on-automated-lines) [업계 분석]
- IPF 출품 가운데 직전 호에 반영되지 않은 주변기기로 가와타 색상 이물 선별기 TS-8000(오토튜닝, 종래기 대비 검출률 30% 향상·재료 수율 15% 개선, 제조사 공표치), 압력·유량 감시와 누액 진단을 갖춘 온도조절기 'ジャストサーモ', 제품 3D 모델로 촬상 동작을 자동 생성하는 MAZIN 외관검사 로봇이 있었다. 발매 시점과 시험 조건은 미확인이다. [プラスチックス・ジャパン・ドットコム (일본어), 2026-11-29](https://plastics-japan.com/archives/9619) [업계 분석]

신규 없음으로 확인: 유신정기(12-03 – 12-04 IR 공시만), 스타세이키(12-01 사이트 개편·고객지원 공지 외 없음), 하모(블로그 최신 11-12), 세일러(공지 최신 09-30), 마쓰이제작소(12-07 내방 감사 공지만), 가와타(新着情報 최신 10-30), WITTMANN(공식 뉴스 12월 발표 없음), Moretto(최신 10월), Conair(12월 관련 항목 없음), Waldorf Technik(HAHN Automation 뉴스룸 기준 신규 없음). Sepro·Hekuma·Motan·알파로봇은 공식 뉴스룸을 확인하지 못했다.

## 로봇제조기술 상세

### 산업·협동로봇·로봇 SW

핵심 2건(현대차 울산EV공장, Rockwell·NVIDIA)은 위 요약에 정리했다.

**[NTT · 도시바] IOWN APN + 클라우드형 PLC — 900 km 상당 거리에서 공장 내부망을 포함한 E2E 제어 응답 최대 19.5 ms, 2027년도 이후 실용화 목표**

- 확인 내용: NTT 무사시노 R&D센터 평가환경에서 생산설비와 도시바 'Meister Controller Cloud PLC 패키지 typeN1'을 NTT의 광 전용망 IOWN APN으로 연결하고, 거리만큼 지연을 부여해 100–1,500 km 조건을 재현했다. PLC 처리부터 설비 응답까지의 E2E 응답은 900 km 상당에서 최대 19.5 ms, 1,500 km 상당에서 최대 25.4 ms였다. 공장 OT LAN에 10 Gbps 이상의 버스트 부하를 걸면 QoS 없이는 제어가 정지했고, 우선 제어를 적용해 해소했다. I/O는 공장 측에 남는 구성이며, 자동차 생산라인과 물류 반송·분류 설비 적용을 상정한다.
- 관련 근거: [NTT 뉴스릴리스 (일본어), 2026-12-07](https://group.ntt/jp/newsrelease/2026/12/07/261207a.html) [공식 발표] / [MONOist (일본어), 2026-12-07](https://monoist.itmedia.co.jp/mn/articles/2612/07/news051.html) [업계 분석]
- 기존 대비 변화: 인터넷 회선형 클라우드 PLC는 응답이 100 ms 이상이어서 빌딩 공조 등에 쓰였다. 2025-11 실증은 약 300 km에서 20 ms 이내였고, 이번에는 공장 내부망까지 포함한 E2E·고부하 조건에서 거리를 약 3배로 늘렸다.
- 생산기술 시사점: 여러 공장의 PLC 로직을 데이터센터에서 일괄 운용·갱신하는 구성에 수십 ms급 응답 근거가 생겼다. 대상은 컨베이어·반송·셀 간 인터록 수준이며, 로봇 서보 루프와 비상정지·안전 PLC 같은 안전 계층은 대상이 아니다. 검사 영상·AI 트래픽이 늘어나는 공장에서는 제어 트래픽 우선순위 설계가 전제다.
- 적용 수준: 기술자료(평가환경 실증). 분류는 기존기술 고도화
- 확인 필요: 실제 장거리 회선 실증, 안전 기능 처리 방식, PLC 스캔 주기, 서비스 형태·가격, 제조사 PoC 일정

**[RoboNext 2026 출품] 가와사키중공업 티칭리스 AI 피킹, 덴소웨이브 COBOTTA PRO+AMR 릴 보급, Dexmal 커넥터 삽입 — 전시 공통 주제는 티칭 제거**

- 확인 내용: 12-02 – 12-04 인텍스 오사카에서 처음 열린 RoboNext에서 가와사키중공업은 현장에서 AI 모델을 추가하고 간섭 회피 경로를 자동 생성하는 티칭리스 AI 피킹, 혼재 화물을 AI로 식별하는 디팔레타이징(CP110L 적용), 로봇과 워크 동작을 연동해 도료 미스트를 억제하는 도장 로봇 협조 시스템, 컨베이어를 멈추지 않는 외관검사 로봇을 출품했다. 덴소웨이브는 COBOTTA PRO를 AMR에 실어 SMT 실장기에 릴을 보급하는 덴소 사내 적용 사례를 재현했으며, QR 코드 위치 보정과 제진으로 재티칭 없이 좌표를 보정한다. 중국 Dexmal은 체화 파운데이션 모델 DM0.5 기반으로 형상이 다른 부품의 케이블을 파지·정렬·삽입·탈거하는 'Insert Anything'과 커넥터 삽입·검사 데모를 냈다.
- 관련 근거: [ロボスタ (일본어), 2026-12-02](https://robotstart.info/article/2026/12/02/382693.html) [업계 분석] / [carview!·Response (일본어), 2026-12-01](https://carview.yahoo.co.jp/news/detail/8c778ca5454c973da2ebee27b62745ceea8120c2) [업계 분석] / [Dexmal 보도자료(PR Newswire 배포, TNGlobal 게재), 2026-12-02](https://technode.global/prnasia/dexmal-unveils-its-embodied-ai-ecosystem-to-global-audiences-at-robonext-2026/) [공식 발표] / [MONOSCOPE (일본어), 2026-12-05](https://monoscope-media.com/robonext-2026-highlights/) [2차 인용]
- 기존 대비 변화: 가와사키 CP110L(2026-02 발매)과 neoROSET(2024-12 발매)은 기존 제품이고([가와사키중공업 로봇 보도자료 목록 (일본어), 2026-12-09 확인](https://www.khi.co.jp/pressrelease/robot/) [공식 발표]), 새 요소는 현장 AI 모델 추가와 경로 자동 생성을 묶은 티칭리스 피킹 구성이다. 덴소웨이브 건은 모바일 매니퓰레이터의 재티칭 부담을 마커 기반 보정으로 줄인 사내 적용 사례다.
- 생산기술 시사점: 모바일 매니퓰레이터는 정지 위치 오차를 마커·비전으로 보정해 설비마다 재티칭하지 않는 방식으로, AI 피킹은 현장에서 모델을 추가하는 방식으로 다품종 대응 공수를 줄이려 한다. 커넥터·케이블 삽입은 와이어하네스·전장 부품 조립 자동화에 남은 과제여서, 성공률·사이클 공개 여부가 실용성 판단 기준이다.
- 적용 수준: 전시 데모(덴소웨이브는 사내 적용 사례 재현). 분류는 기존기술 고도화
- 확인 필요: 각 데모의 성공률·사이클 타임, 가와사키 AI 피킹 제품명·발매 시점, 야스카와 MOTOMAN NEXT-NHC10DE의 VLA·AI 에이전트 데모 실제 내용(이번에도 미확인), 주최 측 결과 보고

[참고] 기간 내·직전 기간 확인했으나 핵심에서 제외한 건

- 가와사키중공업·Beckhoff MOU의 가와사키 측 원문(11-27, 직전 호 열람 실패)을 확인했다. 협업 항목은 SIer 교육·지원 체계, 가와사키 로봇 시스템의 EtherCAT 채용, TwinCAT 등 PC 기반 제어 적용 검토 3가지이며 공동 워킹그룹을 둔다. 기간 내 후속 발표는 없었다. [가와사키중공업 보도자료(AFPBB 게재) (일본어), 2026-11-27](https://www.afpbb.com/articles/-/3664473) [공식 발표]
- SICK은 안전 라이트커튼 deTec4·deTem4용 확장 모듈 2종을 냈다. DMM4는 외부 센서 신호 기반 2·4신호 뮤팅·부분 뮤팅·스마트 재기동 인터록을, DCM4는 물체 패턴 인식으로 팔레트·차체 스키드 같은 정의된 물체만 통과시키고 예상 밖 차단 때 안전 출력을 끊는다. PL e(ISO 13849)·SIL 3(IEC 61508) 대응이다. 로봇 셀·자동차 라인 반입구의 불필요 정지를 줄이는 수단이며, 최초 출시일과 SICK 원문은 확인 필요다. [Robotics & Automation News, 2026-12-08](https://roboticsandautomationnews.com/2026/12/08/sick-launches-expansion-modules-for-intelligent-safety-light-curtains/108303/) [업계 분석]
- NVIDIA는 12-01(직전 호 미반영) GTC Washington, D.C.에서 로봇용 컴퓨팅 IGX Thor가 IEC 61508 적합성 인증(TÜV Rheinland)을 받아 Halos 로봇 안전 스택의 기반이 됐고, Agility가 Digit의 사람 감지 안전계에 이를 통합 중이라고 밝혔다. 학습 기반 인지를 쓰는 로봇의 안전 기능을 인증 하드웨어 위에 올리는 방향이다. [NVIDIA 보도자료, 2026-12-01](https://nvidianews.nvidia.com/news/nvidia-accelerates-us-leadership-with-infrastructure-across-energy-robotics-healthcare-and-quantum-research) / [NVIDIA Blog, 2026-12-01](https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/) [공식 발표]
- Schneider Electric·Delta Electronics는 12-02(직전 호 미반영) 모듈형 다축 서보 드라이브·서보모터·기능안전 부품을 공동 개발하되 제어 플랫폼·펌웨어·IP와 판매는 각사가 따로 유지한다고 발표했다. 제품 출시 시점은 미공개다. [GlobeNewswire 배포본(Taiwan News 게재), 2026-12-02](https://www.taiwannews.com.tw/en/news/6483746) [공식 발표]
- 직전 호 이월 항목 중 미쓰비시전기 MELSOFT Copilot은 발매 공지가 없고 11월 FA 행사 시점에도 래더 작성 AI는 제품화 검토 단계였다([로보켄 (일본어), 2026-11-21](https://robo-ken.jp/media/industry/mitsubishi-serendie-automation-fa-demos/) [2차 인용]). NVIDIA GR00T 2 코드는 12-09 기준 공식 페이지에 'Code Available in December' 표기만 있다([NVIDIA GEAR, 2026-12-09 확인](https://research.nvidia.com/labs/gear/gr00t-2) [공식 발표]). AWS re:Invent 2026 리캡에는 제조 로봇·디지털 트윈 전용 신규 서비스가 없었다([AWS Physical AI Blog, 2026-12-08](https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026-the-recap/) [공식 발표]).

신규 없음으로 확인: FANUC(What's new 기준 로봇 신제품 최신 10-27), Universal Robots(최신 11-24 Inbolt 건), 가와사키중공업(최신 11-27 MOU), 두산로보틱스(최신 10-19), HD현대로보틱스(기간 내 신규 없음), 야스카와전기(NHC10DE 외 없음, 뉴스릴리스 목록은 미열람). ABB·KUKA·Siemens·Beckhoff·Epson·Denso·Nachi·Omron·Stäubli는 검색 기준 기간 내 신규 발표를 찾지 못했고 뉴스룸은 열람하지 못했다. 레인보우로보틱스·뉴로메카·한화로보틱스·Techman·AUBO와 시뮬레이션 SW(Visual Components·RoboDK·ROBOGUIDE·KUKA.Sim·MotoSim·Isaac Sim)는 검색 범위 한계로 확인하지 못했다.

### 물류·휴머노이드·EOAT

핵심 1건(继巧智能)은 위 요약에 정리했다.

**[Geek+(极智嘉)] 바퀴형 휴머노이드 Gino 1 — 복수 고객사 물류창고에 출하 개시, 실운영 환경 성능 검증 단계**

- 확인 내용: 12-07 해외 전문매체 보도 기준, Geek+는 Gino 1을 복수 주요 고객사 창고에 출하하기 시작했다. 바퀴형 이동 플랫폼에 양팔과 3지 핸드를 달았고, 팔은 힘 제어 기능을, 손바닥에는 카메라를 갖췄다. 작업은 상품 피킹·박스 이송·포장·검사이며, 자체 피지컬 AI 플랫폼 Geek+Brain이 작업 계획 계층과 실시간 동작 제어 계층을 나눠 처리한다. 공급 대수와 고객사명은 공개하지 않았다.
- 관련 근거: [로봇신문 (한국어), 2026-12-09](https://www.irobotnews.com/news/articleView.html?idxno=50008) [2차 인용]
- 기존 대비 변화: 2026-09 일본 国際物流総合展 첫 전시 단계에서 고객사 현장 출하로 넘어갔다. AMR 중심 업체가 피킹·포장 같은 조작 공정까지 자체 휴머노이드로 넓혔다.
- 생산기술 시사점: AMR 플릿과 조작 로봇을 같은 업체 플랫폼에서 관제하면 부품창고·키팅 구역의 호출·작업 할당 인터페이스가 단순해진다. 계획과 실시간 제어를 분리한 구조는 지연·안전 요구를 따로 관리하는 설계 방식이다. 제조 현장 적용 여부는 아직 확인되지 않았다.
- 적용 수준: 파일럿(고객사 현장 실증). 분류는 신규 적용사례
- 확인 필요: Geek+ 공식 발표 원문, 가반하중·핸드 자유도·처리량, 고객사 업종(제조 포함 여부), 안전 인증

**[Generative Bionics] Gene.01 안전 설계 — 학습 모델과 독립된 모델 기반 안전 제어층, 전신 촉각 스킨, '전원 차단 시 제어된 하강'을 안전 상태로 정의, Fincantieri 조선소 첫 실작업 시험 2027년 1분기**

- 확인 내용: 이탈리아기술원(IIT) 분사 기업 Generative Bionics의 CEO는 12-06 인터뷰에서 Gene.01의 안전 구조를 설명했다. 전신 분산형 다중모드 스킨이 힘·근접·압력·접촉·온도를 감지하고 처리의 상당 부분을 사지 쪽에서 수행하며, 사지의 고속 제어 루프가 충격 흡수·순응·힘 재분배를 맡는다. 안전 핵심 제약은 학습 모델과 독립된 모델 기반 제어층에서 처리해 시험·예측이 가능하게 한다. 휴머노이드는 전원이 끊기면 넘어질 수 있어 '자세 유지 또는 제어된 하강'을 안전 상태로 정의해야 한다고 했고, 접촉력·넘어짐 거동·센서·전원 고장 응답·배터리 안전·사이버보안의 독립 시험과 용도별 인증을 제안했다. Fincantieri 조선소 첫 실작업 시험은 2027년 1분기, 사전양산·출시는 2028–2030년이다.
- 관련 근거: [Robotics & Automation News, 2026-12-06](https://roboticsandautomationnews.com/2026/12/06/interview-with-generative-bionics-ceo-a-machine-that-is-clever-on-average-is-not-the-same-as-a-machine-that-is-safe-in-the-worst-case/108147/) [업계 분석]
- 기존 대비 변화: Fincantieri 협력(2026-02)과 Gene.01 공개(2026-07) 이후 첫 현장 시험 시점과 안전 아키텍처를 구체적으로 밝혔다. 신제품·성능 수치 발표는 아니다.
- 생산기술 시사점: 산업용 로봇의 '정지 = 안전' 개념이 휴머노이드에는 그대로 성립하지 않는다. 공장 도입 위험성 평가에 전원·센서 고장 때 거동과 전신 접촉력 한계를 넣어야 하며, 학습 정책과 인증 대상 안전층을 분리한 구조인지가 공급사 평가 항목이 된다.
- 적용 수준: 기술자료(CEO 인터뷰). 분류는 기존기술 고도화
- 확인 필요: 촉각 스킨 센서 밀도·응답시간, 조선소 시험 공정·대수, 가반하중, 인증 계획

**[PIA Automation · Siemens] AGIBOT I-Bot 2.0 — 암베르크 릴레이 라인 피더 보충 PoC, 다음 단계는 라인 제어 시스템의 자재 요구 신호 직결(원발표 11-30, 직전 호 미반영)**

- 확인 내용: 지멘스 암베르크 공장의 기존 릴레이 생산라인에서 수작업이던 자재 투입을 PIA Automation의 I-Bot 2.0(합작 파트너 AgiBot 공급)이 맡는다. 커넥터 접점·플라스틱 하우징이 담긴 용기를 집어 수 m 이동한 뒤 피딩 장치에 비우고 빈 용기를 지정 위치에 반납하며, 1사이클 6분을 할당해 사이클 단축보다 공정 안정성과 가용률을 우선한다. 3D 카메라·LiDAR에 거리·힘·압력 센서를 융합해 반사면·조명 변화에 따른 오차를 줄이고, 자체 AI 비전은 다른 I-Bot에 최소 수정으로 이식할 수 있다. 다만 현 단계에서는 기존 산업용 로봇처럼 개별 프로그래밍이 대부분 필요하다. 다음 단계에서 라인 제어 시스템에 직접 연결해 자재 요구 신호로 작업을 시작·정지하며, 2027년 상반기 완전 배치 준비가 목표다. 복수 I-Bot이 조립·EOL 검사·라벨링 스테이션 사이에서 자재를 다루는 BMS 생산라인 MotionFlow Line도 2027년 상반기 시판을 목표로 개발 중이다.
- 관련 근거: [Robotics & Automation News, 2026-12-03](https://roboticsandautomationnews.com/2026/12/03/pia-automation-and-siemens-test-humanoid-robot-on-live-production-line/108003/) [업계 분석]. PIA 원보도자료(11-30)는 이번 조사에서 열람하지 못했다.
- 기존 대비 변화: 앞서 다룬 공장 휴머노이드 PoC(라인 말단 포장, 키팅)는 단독 작업이었다. 이번 건은 실생산 라인 피더 보충을 라인 제어 신호와 연동하는 단계를 일정과 함께 제시했다.
- 생산기술 시사점: 수 분 간격의 저빈도 라인사이드 보충이 휴머노이드의 초기 적용 영역임을 보여준다. 자동차 부품 조립 라인의 클립·커넥터·하우징 피더 보충에도 같은 구조를 적용할 수 있으나, 6분 사이클과 개별 프로그래밍 수준에서는 AMR과 고정 로봇 조합 대비 비용·가용률 비교가 먼저다. 운용의 관건은 자재 호출 신호(전자 간판·MES) 연동, 용기·피더 위치 표준화, 가용률 관리다.
- 적용 수준: 파일럿(실생산 라인 PoC). 분류는 신규 적용사례
- 확인 필요: 성공률·가용률, 투입 대수, 안전 방식(펜스·협동), 라인 제어 연동 인터페이스, 지멘스 측 공식 발표

[표준·규제 후속]

- 중국 공업정보화부는 12-02 휴머노이드 강제성 국가표준 9건의 제정 계획을 공시하고 12-03 – 12-09 의견을 받았다. 전기 안전, 기계 안전, 충전기 안전, EMC, 윤리 설계, 암호 응용, 민감 개인정보 보호, 데이터 기록 시스템, 완성기 관리 요구로 모두 신규 제정이며 제정 주기는 18개월이다. 기안 단위에 中国电子技术标准化研究院과 UBTech·AgiBot·Unitree·Xiaomi 등이 들어갔고, 표준 초안 본문은 공개되지 않았다. 기계·전기 안전, EMC, 데이터 기록이 강제 요건이 되면 중국 내 공장에 투입·판매되는 휴머노이드의 설계·시험 조건이 되며, 18개월 주기로 보면 2028년 전후 제정 가능성이 있다 [추정]. [工信部 공시 (중국어), 2026-12-02](https://www.miit.gov.cn/gzcy/yjzj/art/2026/art_b95b47544ef24b11b47977ffdcab883f.html) / [제정 계획표 의견수렴안 PDF (중국어), 2026-12-02](https://www.miit.gov.cn/cms_files/filemanager/1226211233/attach/202611/b832f7923a304758a897f33b2128c9f4.pdf) [공식 발표]
- 중국 다리형 로봇 수출허가제(12-29 시행)의 2족 해당 여부(직전 호 확인 필요)는 공고 전재본 기준으로 일부 정리됐다. 완성기 항목(2B905.a)에는 단족·2족 로봇 관련 제외 조항이 있으나, 소프트웨어(2D905: 로봇 OS·시뮬레이션·데이터 수집·모델 학습)와 기술(2E905: 덱스터러스 핸드·지능형 유연 관절·다중모드 인지 융합·운동·작업 제어 등)은 '모든 유형의 다리형 로봇'에 적용돼 2족 휴머노이드의 SW·기술 수출도 허가 대상이다. 완성기 제외 조항의 정확한 적용 범위는 확인 필요다. [IT之家 (중국어, 공고 전재), 2026-11-30](https://www.ithome.com/1/034/714.htm) [2차 인용]

[참고] 기간 내·직전 기간 확인했으나 핵심에서 제외한 건

- 옴론 로보틱스(OMRON Robotics)는 차세대 AMR LD-150(가반 150 kg)·LD-300(300 kg, 듀얼 스캐너 360° 시야)의 수주를 시작했다(뉴스룸 11-19, Business Wire 12-01, 직전 호 미반영). 통로 폭 1 m, 2.1 m/s, 경사 5°, 무선 유도 충전 18분, ISO 3691-4:2023 준수, ISO Class 5 클린룸 대응이며 FLOW Core로 기종 혼합 최대 100대를 관제한다. 이전 LD 대비 같거나 작은 폭에서 가반 최대 2.5배이고 2027-01 출하다. 첫 공개는 Automate 2026(6월)이다. [OMRON Robotics, 2026-11-19](https://robotics.omron.com/news/new-ld-series-amr-launch/) [공식 발표] / [Robotics & Automation News, 2026-12-04](https://roboticsandautomationnews.com/2026/12/04/omron-launches-new-generation-of-ld-series-autonomous-mobile-robots/108072/) [업계 분석]
- 均胜电子(Joyson) 계열 均胜灵犀는 12-02(직전 호 미반영) 산업용 덱스터러스 핸드 TeleHand Pro P21을 공개했다. 자유도 21개(능동 16·수동 5), 손바닥 내 직구동·텐던·링크 혼합 구동, 3축 힘 촉각 지문 모듈, 약 590 g, ROS 2 지원이며 2026-07 WAIC 공개 모델의 후속이다. 양산·가격은 미확인이다. [Gasgoo, 2026-12-02](https://autonews.gasgoo.com/articles/news/joyson-electronics-unveils-new-generation-dexterous-hand-2128102614990249985) [2차 인용]
- 파나소닉 그룹 3사는 안전 제어 유닛·원격 감시 X-Area Remote·자율이동 SW @mobi를 스즈키 MITRA 섀시와 조합한 이동로봇 솔루션을 RoboNext에서 소개하고 2027년도부터 평가 제공을 목표로 한다고 밝혔다. MITRA 정격 사양은 추가 공개가 없었다. [carview!·Response (일본어), 2026-12-02](https://carview.yahoo.co.jp/news/detail/76f09566cc1e1d9d56b7c1a783d2cd7ec4a44796/?mode=short) [업계 분석]

신규 없음으로 확인: OMRON(LD 외 없음), NSK(RoboNext 출품 보도에서도 액추에이터 토크·감속비 미공개, [MONOist (일본어), 2026-12-02](https://monoist.itmedia.co.jp/mn/articles/2612/02/news068.html) [업계 분석]), MiR(뉴스센터 기간 내 신규 없음), SCHUNK(12월 CTO 인터뷰만), Robotiq(12-03 팔레타이징 세션 요약뿐), OnRobot(기간 내 항목 없음), Festo(12-08 미국 발표 HPSX는 2025년 소개 제품의 재소개로 판단, 2025년 원문 미열람), Boston Dynamics Atlas·Agility Robotics·Locus Robotics·AutoStore(기간 내 제조 관련 기술 발표 없음), 볼보·헥사곤 AEON·UBTech Walker S3(추가 공개 없음). Figure·Apptronik·Tesla Optimus·Unitree는 공식 뉴스룸을 열람하지 못했고, Zimmer·Piab·SMC·ATI·DESTACO·Gimatic·ForwardX·Seegrid·Agilox·OTTO Motors·Zebra Robotics·Sanctuary AI·Fourier는 검색 범위 한계로 확인하지 못했다.

## 금주 변동 포인트

| 구분 | 내용 | 생산기술 관점 |
|------|------|-------------|
| 기술 변화 | 사출: 계획·금형 교체 일정·조건 제안을 MES 상위에서 묶는 사출 특화 AI 에이전트(디밀리언), 카메라 유도로 재티칭을 없앤 무인 금형교환(니치에츠 mQMC ±0.5 mm) / 로봇: 엣지 오프라인 PLC 코드 생성과 격리 런타임(Rockwell·NVIDIA), 원거리 클라우드 PLC E2E 19.5 ms(NTT·도시바), 촉각·힘 제어 기반 유연물 조작(继巧智能) | AI 적용 범위가 설비 단위 보정에서 생산계획·제어 코드·유연물 조작으로 넓어짐. 공통 전제는 오프라인 실행·권한 통제·기준정보 정합성 |
| 업체 변화 | 자동차 부품사와 핸드 업체 합작사의 자체 라인 투입(继峰·LinkerBot), AMR 업체의 조작용 휴머노이드 출하(Geek+), 통신사·PLC 업체의 원거리 제어 인프라 실증(NTT·도시바) | 휴머노이드·핸드 실증의 주체가 로봇 업체에서 부품사 자체 라인으로 넓어짐 |
| 적용사례 변화 | 양산: 현대차 울산EV공장 의장 자동화율 43.3%, 继巧智能 시트 봉제 2교대 / 파일럿: Geek+ 창고 출하, PIA·Siemens I-Bot 피더 보충(직전 기간 발표) / 전시 데모: RoboNext 티칭리스 AI 피킹·모바일 매니퓰레이터·커넥터 삽입 | 의장 공정 로봇화로 모듈 부품의 로봇 파지 기준·공급 단위 요구가 커짐 |
| 표준·규제 변화 | 중국 휴머노이드 강제성 국가표준 9건 제정 계획 의견수렴(12-03 – 12-09), 다리형 로봇 SW·기술 수출허가(12-29 시행, 2족 SW·기술 포함) | 중국산 휴머노이드·관절·핸드 조달과 SW 업데이트의 허가 리스크, 중국 내 투입 시 강제 안전 요건 대비 |
| 확인 필요 | 3사 재생재 보정 효과 수치, JSW QuickAdjust, 스타세이키 LM 스트로크·판매일, 하모 TRX2 판매일, 야스카와 NHC10DE 데모 내용, 继巧智能 대수·사이클, Geek+ 고객 업종 | IPF·RoboNext 결과 보고와 업체 원문으로 보완 |

## 다음 주 모니터링 항목

| 우선순위 | 모니터링 항목 | 카테고리 | 확인 목적 |
|---------|-------------|---------|----------|
| 1 | TCT Japan 2026(12-16 – 12-18, 도쿄 빅사이트) | 금형·적층제조 | 대형 금속 AM(750×750×1,000 mm, 12레이저)과 AM·절삭 하이브리드 금형 제작 장비의 컨포멀 쿨링 금형 적용 사례·수치 |
| 2 | IPF Japan 2026 결과 보고·출품사 사후 자료 | 사출기·취출로봇·주변장치 | 시바우라기계·닛세이·JSW 재생재 보정 수치, JSW QuickAdjust 자동 적용 여부, 스타세이키 LM 스트로크·판매일, 하모 TRX2 판매일, 니치에츠 mQMC 가반·교환 시간 |
| 3 | 继巧智能·LinkerBot, PIA·Siemens 후속 | 휴머노이드·덱스터러스 핸드 | 시트 봉제 스테이션 대수·사이클·수율 기준, I-Bot 라인 제어 신호 연동 결과 |
| 4 | Rockwell FactoryTalk Conductor PLC 코드 생성 상용화 | 로봇 SW·제어 | 제공 시점·라이선스, 지원 언어·컨트롤러, 검증 지표 |
| 5 | 현대차·기아 모바일 로봇 플랫폼 모베드(MobED) 첫 고객 인도(12-08) | 이동로봇 | 고객 업종, 제조 현장 적용 여부, 사양 |
| 6 | NVIDIA GR00T 2 코드 공개(12월 예정) | 로봇 SW | 공개 범위·라이선스, 제조 과제 적용 예 |
| 7 | 중국 휴머노이드 강제표준·수출허가 후속 | 표준·규제 | 의견수렴 후 제정 계획 확정, 2B905 완성기 제외 조항 해석, 12-29 시행 후 통관 운용 |
| 8 | EOAT·AMR 미확인 뉴스룸 | EOAT·AMR | Zimmer·SMC·Piab·ATI·DESTACO·Gimatic 신제품, Geek+ Gino 1 공식 원문 |

## 출처

### 사출성형기술

- [산업일보 (한국어), 디밀리언 사출 공정 특화 AI 에이전트 플랫폼 보도, 2026-12-04](https://kidd.co.kr/news/248385)
- [시바우라기계 (일본어), サーモループHP 신제품 보도자료, 2026-11-25](https://www.shibaura-machine.co.jp/jp/NEWS/product/20261125_3.html)
- [시바우라기계 (일본어), サーモループHP 별지 자료 PDF, 2026-11-25](https://www.shibaura-machine.co.jp/documents/jp/News/press/20261125.pdf)
- [시바우라기계 (일본어), IPF Japan 2026 출품 안내, 2026-11-25](https://www.shibaura-machine.co.jp/jp/NEWS/product/20261125_1.html)
- [Response.jp (일본어), JSW IPF Japan 2026 출품 보도, 2026-11-27](https://response.jp/article/2026/11/27/419508.html)
- [KunststoffWeb (독일어), Idemitsu 유럽 PC 판매 중단 보도, 2026-11-23](https://www.kunststoffweb.de/branchen-news/idemitsu_vertrieb_von_polycarbonat_in_europa_wird_eingestellt_t261528)
- [Plastics Today, ENGEL Launches Fast-Track Machine Program, 2026-12-03](https://www.plasticstoday.com/injection-molding/engel-launches-fast-track-machine-program)
- [니치에츠, PR TIMES (일본어), Zeroteach-mQMC 보도자료, 2026-10-28](https://prtimes.jp/main/html/rd/p/000000009.000157362.html)
- [마쓰이제작소, PR TIMES (일본어), IPF Japan 2026 출품 보도자료, 2026-10-20](https://prtimes.jp/main/html/rd/p/000000007.000120178.html)
- [마쓰이제작소 (일본어), IPF Japan 2026 특설 페이지, 2026-12-09 확인](https://matsui.net/lp/ipf2026/)
- [스타세이키 (일본어), 취출로봇 LM SERIES 특설사이트, 2026-12-09 확인](https://takeout-robot.starseiki.biz/)
- [스타세이키 (일본어), 고객지원 특설사이트 개설 공지, 2026-12-01](https://starseiki.biz/news/20261201-879/)
- [하모 (일본어), 웹세미나 리포트 TRX2 시리즈, 2026-11-04 게시](https://www.injection-molding.jp/report/20261028)
- [プラスチックス・ジャパン・ドットコム (일본어), IPF Japan 2026 성형기 외 출품 정리, 2026-11-29](https://plastics-japan.com/archives/9619)
- [Plastech, Hugo Stiehl Automates Handle Production with Wittmann, 2026-12-02](https://www.plastech.pl/en/news/hugo-stiehl-automates-handle-production-with-wittmann-23097)
- [Automation World, Closing the Alerting Gap on Automated Lines, 2026-12-02](https://www.automationworld.com/factory/digital-transformation/news/55422635/closing-the-alerting-gap-on-automated-lines)

### 로봇제조기술

- [현대자동차그룹 HMG TV (한국어), 현대자동차 울산EV공장 준공식 개최, 2026-12-08](https://www.hyundaimotorgroup.com/ko/tv/hyundai-motor-company-ulsan-ev-plant-opening-ceremony)
- [연합뉴스(한민족센터 게재) (한국어), 힘든 작업은 로봇, 세심한 작업은 사람…현대차 울산EV공장, 2026-12-03](https://www.koreancenter.or.kr/news/articleView.html?idxno=1449149)
- [머니투데이 (한국어), 현대차 울산EV공장 자동화 보도, 2026-12-04](https://mt.co.kr/industry/2026/12/04/2026120318441945471)
- [Gasgoo, LinkerBot Enters Auto Seat Production, Boosting Single-Station Output 30% over Manual Labor, 2026-12-08](https://autonews.gasgoo.com/articles/news/linkerbot-enters-auto-seat-production-boosting-single-station-output-30-over-manual-labor-2130298307012128768)
- [中国证券报·中证网 (중국어), 继峰股份 로봇 사업 진전 보도, 2026-11-26](https://www.cs.com.cn/ssgs/01/2026/11/26/detail_2026112610054950.html)
- [Rockwell Automation 보도자료(TNGlobal 게재), Rockwell Automation Demonstrates Secure, Fully Offline Agentic AI for Industrial Automation with NVIDIA, 2026-12-04](https://technode.global/prnasia/rockwell-automation-demonstrates-secure-fully-offline-agentic-ai-for-industrial-automation-with-nvidia/)
- [Rockwell Automation, FactoryTalk Conductor NVIDIA Nemotron 지원 보도자료, 2026-10-22](https://www.rockwellautomation.com/en-us/company/news/press-releases/rockwell-automation-expands-factorytalk-conductor-with-nvidia-nemotron-support.html)
- [NVIDIA Blog, OpenShell·RTX Spark 로컬 AI, 2026-12-01](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)
- [헬로티 (한국어), Rockwell·NVIDIA 오프라인 에이전틱 AI 보도, 2026-12-08](https://hellot.net/news/article.html?no=117004)
- [NTT (일본어), IOWN APN·클라우드형 PLC 실증 뉴스릴리스, 2026-12-07](https://group.ntt/jp/newsrelease/2026/12/07/261207a.html)
- [MONOist (일본어), NTT·도시바 클라우드 PLC 실증 보도, 2026-12-07](https://monoist.itmedia.co.jp/mn/articles/2612/07/news051.html)
- [ロボスタ (일본어), 가와사키중공업 RoboNext 2026 출품 보도, 2026-12-02](https://robotstart.info/article/2026/12/02/382693.html)
- [carview!·Response (일본어), 덴소웨이브 RoboNext 2026 출품 보도, 2026-12-01](https://carview.yahoo.co.jp/news/detail/8c778ca5454c973da2ebee27b62745ceea8120c2)
- [Dexmal 보도자료(TNGlobal 게재), Dexmal Unveils Its Embodied AI Ecosystem to Global Audiences at RoboNext 2026, 2026-12-02](https://technode.global/prnasia/dexmal-unveils-its-embodied-ai-ecosystem-to-global-audiences-at-robonext-2026/)
- [MONOSCOPE (일본어), RoboNext 2026 하이라이트, 2026-12-05](https://monoscope-media.com/robonext-2026-highlights/)
- [가와사키중공업 (일본어), 로봇 보도자료 목록, 2026-12-09 확인](https://www.khi.co.jp/pressrelease/robot/)
- [가와사키중공업 보도자료(AFPBB 게재) (일본어), Beckhoff와 협업 MOU, 2026-11-27](https://www.afpbb.com/articles/-/3664473)
- [Robotics & Automation News, SICK Launches Expansion Modules for Intelligent Safety Light Curtains, 2026-12-08](https://roboticsandautomationnews.com/2026/12/08/sick-launches-expansion-modules-for-intelligent-safety-light-curtains/108303/)
- [NVIDIA 보도자료, NVIDIA Accelerates US Leadership with Infrastructure across Energy, Robotics, Healthcare and Quantum Research, 2026-12-01](https://nvidianews.nvidia.com/news/nvidia-accelerates-us-leadership-with-infrastructure-across-energy-robotics-healthcare-and-quantum-research)
- [NVIDIA Blog, 로봇 안전 관련 GTC D.C. 발표, 2026-12-01](https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/)
- [GlobeNewswire 배포본(Taiwan News 게재), Schneider Electric·Delta Electronics 모션 기술 협력, 2026-12-02](https://www.taiwannews.com.tw/en/news/6483746)
- [로보켄 (일본어), 미쓰비시전기 FA 데모 보도, 2026-11-21](https://robo-ken.jp/media/industry/mitsubishi-serendie-automation-fa-demos/)
- [NVIDIA GEAR, GR00T 2, 2026-12-09 확인](https://research.nvidia.com/labs/gear/gr00t-2)
- [AWS Physical AI Blog, Physical AI at AWS re:Invent 2026: The Recap, 2026-12-08](https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026-the-recap/)
- [로봇신문 (한국어), Geek+ 바퀴형 휴머노이드 Gino 1 출하 보도, 2026-12-09](https://www.irobotnews.com/news/articleView.html?idxno=50008)
- [Robotics & Automation News, Interview with Generative Bionics CEO, 2026-12-06](https://roboticsandautomationnews.com/2026/12/06/interview-with-generative-bionics-ceo-a-machine-that-is-clever-on-average-is-not-the-same-as-a-machine-that-is-safe-in-the-worst-case/108147/)
- [Robotics & Automation News, PIA Automation and Siemens Test Humanoid Robot on Live Production Line, 2026-12-03](https://roboticsandautomationnews.com/2026/12/03/pia-automation-and-siemens-test-humanoid-robot-on-live-production-line/108003/)
- [工信部 (중국어), 휴머노이드 강제성 국가표준 제정 계획 공시, 2026-12-02](https://www.miit.gov.cn/gzcy/yjzj/art/2026/art_b95b47544ef24b11b47977ffdcab883f.html)
- [工信部 (중국어), 제정 계획표 의견수렴안 PDF, 2026-12-02](https://www.miit.gov.cn/cms_files/filemanager/1226211233/attach/202611/b832f7923a304758a897f33b2128c9f4.pdf)
- [IT之家 (중국어), 상무부·해관총서 다리형 로봇 수출통제 공고 전재, 2026-11-30](https://www.ithome.com/1/034/714.htm)
- [OMRON Robotics, New LD Series AMR Launch, 2026-11-19](https://robotics.omron.com/news/new-ld-series-amr-launch/)
- [Robotics & Automation News, Omron Launches New Generation of LD Series Autonomous Mobile Robots, 2026-12-04](https://roboticsandautomationnews.com/2026/12/04/omron-launches-new-generation-of-ld-series-autonomous-mobile-robots/108072/)
- [Gasgoo, Joyson Electronics Unveils New-Generation Dexterous Hand, 2026-12-02](https://autonews.gasgoo.com/articles/news/joyson-electronics-unveils-new-generation-dexterous-hand-2128102614990249985)
- [carview!·Response (일본어), 파나소닉 그룹·스즈키 MITRA 이동로봇 솔루션 보도, 2026-12-02](https://carview.yahoo.co.jp/news/detail/76f09566cc1e1d9d56b7c1a783d2cd7ec4a44796/?mode=short)
- [MONOist (일본어), NSK RoboNext 2026 출품 보도, 2026-12-02](https://monoist.itmedia.co.jp/mn/articles/2612/02/news068.html)
