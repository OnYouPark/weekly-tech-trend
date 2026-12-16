---
title: 생산기술 신규기술 브리핑 - 2026년 12월 3주차
date: 2026-12-16
type: production
period: 2026년 12월 3주차
tags: [ESOX-PLAST, MuCell, Envalior Pocan, UL 3115, ABB RobotDriver, Seres AIROB, Ti5 Robot, Kozuchi Physical OS]
summary: 사출은 장비사 신제품 발표 공백 속에 WITTMANN 고객 ESOX-PLAST가 서보유압 사출기 3대·패드인쇄·카메라 검사·조립을 사출기 상부 버퍼로 묶어 월–금 24시간 대부분 무인으로 돌리는 연 최대 400만 개 규모 자동차 시트 래치 셀을 공개했고, ENGEL·Trexel은 MuCell 미세발포를 유도가열 금형·가스 카운터프레셔와 결합해 가시 부품 외관 한계를 보완하는 성형을 시연하며 ABS 시편 사이클 36초에서 26초 단축 사례를 제시함. 로봇은 LG전자가 테네시 공장 PoC 데이터로 VLA 소프트웨어의 UL 3115 인증을 받아 학습형 로봇 제어의 제3자 AI 안전 평가 사례를 만들었고, ABB는 OmniCore 로봇을 Python·C++·ROS 2로 외부 제어하고 텔레오퍼레이션 시연 데이터를 수집하는 RobotDriver를 공개했으며, 세레스는 자체 완성차 공장의 검사·물류 로봇을 AIROB 브랜드로 묶어 범용 섀시 플랫폼·SDK 외부 공급을 선언함
---

# 생산기술 신규기술 브리핑 - 2026년 12월 3주차

> 2026-12-10 – 2026-12-16 사출성형·로봇제조 신규 기술 변화

이번 주 사출은 IPF Japan 2026 이후 장비사 신제품 발표 공백이 이어졌다. 확인한 사출기 업체 공식 뉴스룸(ARBURG·KraussMaffei·닛세이·시바우라기계·FANUC)에는 기간 내 신규 기술 발표가 없었고, 변화는 셀·공정 단위 적용에서 나왔다. WITTMANN 고객지는 사출기 3대·패드인쇄·카메라 검사·조립을 셀 내부 버퍼로 묶어 월–금 24시간 대부분 무인으로 돌리는 자동차 시트 래치 양산 셀을 공개했고, ENGEL·Trexel은 미세발포를 동적 금형온도·가스 카운터프레셔와 결합해 가시 부품 외관 한계를 보완하는 시연 결과를 내놨다. 소재는 Hella가 77 GHz 레이더 레이돔에 Envalior 레이저 투과 PBT를 채택했다. 로봇은 학습형 제어를 기존 로봇·안전 체계 위에 얹기 위한 인증·인터페이스 정비가 중심이었다. LG전자는 공장 PoC 데이터로 VLA 소프트웨어의 UL 3115 인증을 받았고, ABB는 OmniCore 로봇을 범용 언어·ROS 2로 외부 제어하는 RobotDriver를, 후지쯔는 이종 로봇 작업 배정 플랫폼을 내놨다. 휴머노이드는 세레스(Seres)의 자체 공장 투입 로봇 브랜드화, Ti5의 관절모듈 자동 조립라인 양산, 국내 이족 휴머노이드 규제특례 실증 공개가 있었다. 직전 호 확인 필요 항목 가운데 스타세이키 LM 발매·구조 사양과 Rockwell FactoryTalk Conductor 제공 시점(2027년 1분기)이 확인됐고, 직전 호 [참고]의 SICK DMM4는 2025년 출시 제품으로 정정한다. 점검한 EOAT·그리퍼·AMR 업체 뉴스룸에는 기간 내 신제품이 없었다.

## 금주 핵심 요약

### 사출성형기술

**[WITTMANN · ESOX-PLAST] 자동차 시트 래치 통합 셀 — 서보유압 사출기 3대·패드인쇄·카메라 검사·조립을 셀 내부 버퍼로 묶어 월–금 24시간 대부분 무인 운전, 연 최대 400만 개**

- 확인 내용: WITTMANN 고객지 innovations 4/2026(12-15 게시)에 따르면 슬로바키아 ESOX-PLAST(Uhorská Ves 공장)는 뒷좌석 등받이 해제 버튼 어셈블리(시트 래치)를 연 최대 400만 개 생산해 유럽 완성차 조립공장 5곳, 18개 차종에 공급한다. 하우징(좌·우, PP-GF)은 4캐비티 금형 2벌(슬라이드·리프터 동작 합계 42개), 버튼(PBT-GF)은 8캐비티 금형 1벌로 성형한다. 설비는 서보유압 SmartPower 240 XL(대형 플래튼 사양) 3대와 각 기에 붙은 W 시리즈 직교 취출로봇이며, 1대는 조작반을 후면으로 옮겨 라인 면적을 약 80 m²로 줄였다. 패드인쇄 직후 버튼은 사출기 형체부 위 컨베이어를 선입선출로 순환하며 잉크를 건조하고, 양품 하우징도 소량 상시 비축해 구성 설비 하나가 서거나 불량이 배출돼도 라인이 계속 돈다. 인쇄부 카메라 100% 검사와 조립 후 2차 검사를 두고, 불량품은 경사 배관으로 중력 배출한다. 사람은 포장 1인뿐이다. 버퍼 시스템은 별도 사업부로 분리해 WITTMANN 직교로봇과 묶은 모듈로 외부 판매하며, 조건에 따라 최대 12시간 분량을 버퍼링한다고 밝혔다.
- 관련 근거: [WITTMANN innovations 4/2026 PDF, 2026-12-15](https://www.wittmann-group.com/sites/default/files/2026-12/innovations-26-04-en.pdf) / [WITTMANN 뉴스, 2026-12-15](https://wittmann-group.com/en/issue-42026-innovations) [공식 발표]
- 기존 대비 변화: 이전 공급처(아프리카)에서는 잉크가 덜 마른 채 조립돼 스크랩이 났다(업체 설명). 새 라인은 외부 중간 저장이나 FIFO 캐비닛 없이 건조 대기와 설비 간 속도 차를 셀 안 버퍼로 흡수한다. 사출 셀에 후공정을 직결하는 구성 자체는 새롭지 않으나, 버퍼를 사출기 상부 공간에 두고 독립 모듈로 상품화한 점이 다르다.
- 생산기술 시사점: 다슬라이드·다캐비티 금형을 쓰는 소형 기능 부품은 금형이 커도 필요 형체력이 낮아, 대형 플래튼 기종으로 사출기 톤수를 낮출 수 있다. 사출–인쇄–조립을 직결하면 한 설비의 순간 정지가 라인 전체로 번지므로, 공정 간 버퍼 용량과 불량 배출 경로가 무인 운전의 성립 조건이 된다. 업체도 순간 정지·스크랩 발생 때 시스템 전체 거동을 핵심 난제로 꼽았다.
- 적용 수준: 양산. 분류는 신규 적용사례
- 확인 필요: 라인 가동 개시 시점, 사이클 타임·OEE·스크랩률, 12시간 버퍼 산정 조건, 카메라 검사 사양, MES 연동 여부

**[ENGEL · Trexel] foammelt days 2026 — MuCell 미세발포를 유도가열 금형·가스 카운터프레셔와 결합해 가시 부품 외관 한계를 보완하는 성형 시연, ABS 시편 사이클 36 s→26 s 사례 공개**

- 확인 내용: 12-02 – 12-03 슈베르트베르크에서 약 100명이 참석한 발포 사출 콘퍼런스 결과가 12-10 보도됐다. 기술 발표 10건 가운데 Proplast는 ABS 시편을 MuCell로 성형하면 일반 성형 대비 중량 약 7% 감소, 사이클 36 s→26 s, 형체력·휨 동반 감소를 제시했다. Roctool은 미세발포에 유도가열·급속냉각(동적 금형온도)을 결합해 발포 코어와 고품질 스킨층을 만들고, 설계를 바꾼 부품 중량을 약 327 g에서 213 g으로 줄인 예를 들었다. 라이브 시연은 3건이다. ① victory 2460/500 tech에서 MuCell과 Roctool 유도가열 금형으로 고광택면과 무광 텍스처·레이저 구조면이 섞인 PC/ABS 내장 트림 패널을 성형했고 흐름자국·웰드라인은 육안으로 보이지 않았다. ② e-victory 465/120 tech에서 MuCell과 가스 카운터프레셔(GCP)로 MABS 박스를 성형했다. 사출 전 밀폐 금형에 가스압을 걸어 충전 중 셀 성장을 늦춰 스킨층을 치밀하게 만든다. ③ victory 320/120 tech에서 화학발포와 tape sandwich를 결합해 섬유강화 인서트에 CF 강화 PPS 컴파운드를 오버몰딩한 드론 로터 블레이드를 성형하고 easix 로봇으로 취출했다. 워크숍 과제로는 투자 회수, 경험 없는 기업의 도입 방법, 다캐비티 금형의 부품 중량 편차가 나왔고, 금형 신호 기반 공정 제어와 기존 제품 iQ weight control이 대응안으로 논의됐다. ENGEL은 Trexel 투자를 바탕으로 MuCell을 경쟁사를 포함한 사출 시장 전체에 공급하겠다고 밝혔다.
- 관련 근거: [PlasticsToday, 2026-12-10](https://www.plasticstoday.com/injection-molding/foaming-momentum-builds-at-engel-foammelt-days) [업계 분석] / 비교 기준: [ENGEL 보도자료, 2024-11-18](https://www.engelglobal.com/en/gb/company/media-center/news-press/foam-injection-moulding-from-a-to-z-at-the-foammelt-days-2024) [공식 발표]. 이번 행사의 ENGEL 공식 결과 보도자료 원문은 열람하지 못했다.
- 기존 대비 변화: MuCell, 유도가열 금형, GCP는 각각 기존 기술이다. 2024년 행사는 발포 기초와 소재사 사례 중심이었고, 이번에는 발포의 외관 결함을 동적 금형온도·GCP 조합으로 보완해 가시 부품에 적용하는 시연과 사이클·중량 정량 사례가 함께 제시됐다. MuCell–Roctool 조합의 최초 공개 시점은 확인하지 못했다.
- 생산기술 시사점: 발포는 보압 의존을 줄여 사이클·형체력·휨을 낮추지만, 표면 외관 문제로 가시 부품 적용이 제한돼 왔다. 동적 금형온도나 GCP를 결합하면 적용 범위가 넓어지는 대신 금형 가열·냉각 설비, 가스 밀폐 금형 설계, 가열·냉각 시간에 따른 사이클 상쇄를 함께 검증해야 한다. 다캐비티 중량 편차가 여전히 과제여서 캐비티 압력 등 금형 신호 기반 모니터링이 도입 전제다.
- 적용 수준: 전시 데모(라이브 시연)·기술자료(사례 발표). 분류는 기존기술 고도화
- 확인 필요: Proplast 시험 조건(두께, 가스 종류·함량, 설비), Roctool 사례의 부품·소재, PC/ABS 패널의 사이클·승온 조건, 양산 적용 고객

### 로봇제조기술

**[LG전자] 산업용 로봇 VLA 소프트웨어 UL 3115 인증 — 동작을 생성하는 AI 모델과 학습·운영 프로세스를 테네시 공장 PoC 데이터로 제3자 평가, 로봇 하드웨어는 범위 밖**

- 확인 내용: LG전자는 12-14 자체 개발한 VLA(Vision-Language-Action) 모델이 UL Solutions의 UL 3115 인증을 받았다고 발표했다. 평가 대상은 VLA 소프트웨어와 데이터 관리·모델 학습·운영·거버넌스 프로세스이고, 평가 항목은 견고성·신뢰성, 위험관리, 공정성·편향, 프라이버시, 책임성, 투명성·설명가능성이다. 로봇 하드웨어는 인증 범위에서 빠진다. VLA는 NVIDIA Isaac GR00T 1.7 기반이며, 미국 테네시 공장 생산라인에 배치해 시험했고 LG CLOiD를 실제 생산공정에 투입한 초기 PoC 현장 데이터가 인증 근거의 상당 부분을 이뤘다. VLA는 LG의 인지·모션플래닝·내비게이션 시스템과 함께 동작해 생성 동작을 실행 전에 점검하고, 실패하면 감지·복구한다. 사내 Responsible AI 체계(위험 분류, 데이터 거버넌스 점검, 출시 전 레드팀 리뷰, 출시 후 대응)가 증빙으로 쓰였다. '최초'는 산업용 로봇 AI 소프트웨어로 한정한 LG 주장으로, LG 조사와 UL 확인(2026-12 기준)에 근거한다. UL 3115는 UL Solutions가 2025-10 공표한 AI 탑재 제품 안전성 평가 기준(Outline of Investigation)으로, 제품별 수직 표준과 함께 쓰는 수평적 기준이다. UL은 이를 로봇 제품 안전 표준(UL 3300 등)과 상호보완 관계로 설명한다.
- 관련 근거: [LG전자 보도자료(PR Newswire), 2026-12-14](https://www.prnewswire.com/news-releases/lg-electronics-earns-worlds-first-ul-3115-certification-for-robot-ai-software-302966217.html) [공식 발표] / [ZDNet Korea (한국어), 2026-12-14](https://zdnet.co.kr/view/?no=20261214084352) [2차 인용] / [UL Solutions UL 3115 서비스 페이지 (한국어), 2026-12-16 확인](https://www.ul.com/ko/services/ul-3115-ai-safety-certification-services-ai-enabled-products) / [UL Solutions AI 탑재 로봇 안전 페이지, 2026-12-16 확인](https://www.ul.com/services/safety-ai-enabled-consumer-and-commercial-robots) [공식 발표]
- 기존 대비 변화: 기존 로봇 안전 인증은 하드웨어와 안전 기능(ISO 10218, 기능안전 PL/SIL) 중심이었다. 이번 건은 동작을 생성하는 AI 모델과 그 학습·운영 프로세스를 실공장 PoC 데이터로 제3자가 평가했다. 11-11 호에서 다룬 CLOiD 공장 PoC의 후속이다.
- 생산기술 시사점: VLA 탑재 로봇을 도입할 때 학습 데이터 관리·레드팀·수명주기 모니터링 같은 AI 거버넌스 증빙을 구매 사양·감사 항목으로 요구할 외부 기준이 생겼다. 인증이 소프트웨어·프로세스에 한정되므로 로봇·셀 위험성 평가(ISO 10218-1/-2, 협동 운전 시 ISO/TS 15066)와 안전 컨트롤러 기능안전은 별도로 확보해야 한다. 'VLA 출력 → 실행 전 검증 → 실행 → 실패 감지·복구' 계층이 인증 근거로 제시된 만큼, 조립·체결 공정에 VLA를 넣을 때도 기존 모션플래너·안전 기능으로 감싸는 구조와 실패·복구 로그의 추적성이 검증 단위가 될 가능성이 크다 [추정]. 재학습·모델 버전 변경 때 인증 유지 조건이 운용상 쟁점이다.
- 적용 수준: 파일럿(공장 PoC 기반 인증). 분류는 신규 적용사례(2025-10 공표 기준의 산업용 로봇 AI 소프트웨어 첫 적용, LG 주장)
- 확인 필요: PoC 대상 공정·작업과 성공률·사이클 타임, 인증 번호·UL 데이터베이스 등재, 재학습 시 인증 유지 조건, 라인 상시 투입 여부

**[ABB Robotics] OmniCore RobotDriver — C++·Python·ROS 2로 산업용·협동로봇을 외부 제어하고, 텔레오퍼레이션 시연을 기록해 같은 로봇에 학습 모델을 배포하는 경로 제공**

- 확인 내용: 12-15 보도 기준, ABB는 산업용·협동로봇 제어용 소프트웨어 라이브러리 RobotDriver를 공개했다. 네이티브 C++·Python 인터페이스와 공식 ROS 2 드라이버를 제공하고, EGMC(Externally Guided Motion and Command) 인터페이스로 서드파티 텔레오퍼레이션·AI 추론 도구가 위치·명령을 실시간 스트리밍한다. 고주파 피드백 신호로 모션 데이터를 기록해 AI 학습에 쓴다. 기존 EGM을 확장해 RAPID 프로그램으로 쓰던 명령 시퀀스를 외부 애플리케이션이 생성할 수 있고, 모션 실행·힘/센서 제어·안전 기능·자동 경로계획은 OmniCore 컨트롤러가 그대로 맡는다. Python 인터페이스로 에이전트형 AI 도구가 자연어 지시를 로봇 명령으로 바꾸는 구성도 가능하다. 활용 예로 비정형 물체 픽앤플레이스를 텔레오퍼레이션으로 시연·기록하고, 모방학습 모델을 학습시켜 같은 로봇에 배포하는 흐름을 제시했다.
- 관련 근거: [The Robot Report, 2026-12-15](https://www.therobotreport.com/abb-wants-ai-developers-to-put-its-robots-to-work/) [업계 분석]. ABB 공식 보도자료 원문은 확인하지 못했다.
- 기존 대비 변화: ABB 로봇 제어는 전용 언어 RAPID와 경로 유도용 EGM 중심이었다. 범용 언어·ROS 2 공식 지원과 명령 시퀀스의 외부 생성으로 넓어졌고, 2026-10 AI 로봇 애플리케이션 학습·배포 도구 발표([ABB, 2026-10](https://www.abb.com/global/en/news/139391/prsrl-abb-robotics-enables-anyone-to-train-deploy-and-optimize-ai-powered-robotics-applications) [공식 발표])에 이어 외부 AI 개발 도구와의 연결을 확대했다.
- 생산기술 시사점: 모방학습용 시연 데이터를 연구용 로봇이 아니라 라인에 투입할 기종에서 직접 수집·배포하는 경로가 생겼다. 안전·모션은 OEM 컨트롤러에 두고 상위 판단만 외부화하는 분업 구조여서, 셀 위험성 평가에서 외부 스트리밍 명령에 대한 안전 기능 적용 범위, 통신 주기·지연, 통신 두절 때 정지 동작을 따로 검증해야 한다. RAPID 숙련 인력 의존은 줄지만 외부 코드의 형상·버전 관리 체계가 새로 필요하다.
- 적용 수준: 확인 필요(제품 공개 보도 단계, 제공 개시·대상 기종 미확인). 분류는 기존기술 고도화
- 확인 필요: ABB 공식 원문, 제공 개시일·라이선스, 지원 RobotWare 버전·기종, EGMC 주기·지연, SafeMove 등 안전 기능 연동 방식

**[세레스(Seres) · 赛力斯凤凰] 물리 AI 브랜드 AIROB — 자체 완성차 공장에 투입한 검사·물류 로봇을 브랜드화하고, 산업 고객에 범용 섀시 플랫폼·SDK 공급 선언**

- 확인 내용: 세레스 자회사 赛力斯凤凰은 12-14 AIROB를 출범했다. 산업·서비스·소비 3개 영역을 다루며, 산업 고객에게 공업급 범용 섀시 플랫폼과 표준 하드웨어·소프트웨어 스택, 2차 개발용 SDK를 제공한다. 제일재경(第一财经)이 입수한 세레스 공식 정보(电子工程专辑 인용)에 따르면 휴머노이드는 2025년 말 슈퍼팩토리에 들어가 완성차 외관·섀시 보조검사, 입고 자재 바코드 스캔, 토트 운반, 자재 검증을 맡는다. 특정 검사 작업은 1대가 1회 8시간 연속 작업하고, 여러 대를 교대 보충해 24시간 연속 작업을 지원한다. 충칭 량싱 공장에서는 '小赛01'이 섀시 배관 배치·부품 장착·볼트 체결 보조검사를, '小赛02'가 차체 도장면·갭·사양 정합 검증을 맡는다. 상하이증권보 12-15 현장 취재에서는 W11이 问界(AITO) 자동화 라인에서 최종조립 후 외관검사와 섀시 보조검사를 수행하고, 4륜 바퀴-다리형 D20이 공장 순찰을, R11이 전시장 안내를 맡았다. 공장 안에 독립된 로봇 조립 라인이 있으며, 휴머노이드 연간 설계 능력 6,000대, 핵심 부품 국산화율 75%라고 밝혔다(사측 수치).
- 관련 근거: [电子工程专辑 (중국어), 2026-12-14](https://www.eet-china.com/news/202612142086.html) [2차 인용] / [上海证券报(东方财富网 게재) (중국어), 2026-12-16](https://finance.eastmoney.com/a/202612163956173420.html) [2차 인용] / [CnEVPost, 2026-12-15](https://cnevpost.com/2026/12/15/seres-launches-airob-robotics-brand/) [2차 인용]
- 기존 대비 변화: 2026-06 공개 영상에서는 검사용 '小赛'가 공장에서 기초 작업을 하는 수준이었다. 이번에 바퀴형·바퀴-다리형·서비스형으로 제품군을 넓혀 외부 판매 브랜드로 전환하고, 사내 로봇 조립 라인과 설계 능력을 처음 공개했다. 완성차 OEM이 자체 공장을 첫 수요처이자 검증장으로 쓰는 구조다.
- 생산기술 시사점: 완성차 OEM의 초기 적용 공정이 조립 작업 자체가 아니라 최종조립 후 검사·입고 검증·토트 운반 같은 검사·라인사이드 물류에 몰려 있다. '1대 8시간 연속 + 교대 보충 24시간' 구성은 배터리 주기를 전제로 투입 대수를 산정하는 운영 설계의 예다. 같은 기사는 11월 차이신(财新) 보도를 인용해 일부 완성차 공장의 휴머노이드 시험이 부품 분류 공정에서 파지 정확도·속도 미달과 원가 열위로 단기 시험에 그쳤다고 전했다. 공개 영상보다 공정별 정량 지표로 판단해야 한다.
- 적용 수준: 파일럿(업체는 실생산 작업 지속 수행을 주장, 정량 지표 미공개). 분류는 신규 적용사례
- 확인 필요: W11 형태·담당 공정(CnEVPost는 바퀴형 양팔 로봇이 자재 분류·부품 조립·적재·하역을 맡는다고 보도해 매체 간 차이), 투입 대수·성공률·사이클 타임, 외부 공급 섀시 플랫폼 사양, 세레스 공식 보도자료 원문

## 사출성형기술 상세

### 사출기·금형·소재

핵심 1건(ENGEL·Trexel)은 위 요약에 정리했다.

**[Hella · Envalior] Pocan C3230LT / C3230LT S1 — 77 GHz 레이더 레이돔에 레이저 투과 PBT 채택, 레이저 용착과 UV 레이저 마킹을 한 소재로 처리**

- 확인 내용: Hella는 차세대 77 GHz ADAS 레이더 센서(코너 레이더를 포함한 원가형·성능형 제품군)의 레이돔(전면 커버)에 Envalior PBT 2종을 채택했다. 두 소재 모두 유리섬유 30% 단섬유 강화 PBT로, 유전율(Dk)·유전손실(Df)이 낮아 77/79 GHz 대역 투과손실이 작다. 블랙 C3230LT의 레이저 투과율은 980 nm·1 mm 시편 기준 일반 PBT의 약 2배이고 S1은 그보다 높다(수치 미공개). 하우징 형상상 라벨을 붙일 공간이 없어, 레이돔에 355 nm UV 레이저로 카메라 판독용 표식을 직접 새긴다. 업체는 저휨, 양호한 사출 가공성, 레이저 투과 용착이 사이클 결정 공정이 되지 않는다는 점을 들었다.
- 관련 근거: [PlasticsToday, 2026-12-14](https://www.plasticstoday.com/automotive-mobility/envalior-compounds-advance-hella-radomes) [업계 분석] / [BIS Infotech, 2026-12-11](https://www.bisinfotech.com/hella-selects-envalior-pbt-for-low-warpage-and-laser-transparent-adas-radar-radomes/) [2차 인용] / 소재 배경: [Envalior 보도자료, 2024-10-15](https://www.envalior.com/en-us/insights/press-release/2024-10-15-envalior-expands-pbt-compounds-for-laser-transmission-welding) [공식 발표]
- 기존 대비 변화: C3230LT는 비정질 PC를 블렌드해 결정화도를 낮춘 그레이드로 2024-10 공개됐다. 이번 변화는 1차 부품사의 차세대 레이더 채택과 투과율을 높인 S1 변형이다(S1 공개 시점 확인 필요).
- 생산기술 시사점: 레이돔은 신호 경로에 놓이는 사출품이어서 두께 편차·섬유 배향·휨이 전파 투과 균일성에 직결된다. 게이트 위치와 배향 제어, 두께 공차 관리가 외관이 아니라 성능 요건이 된다. 레이저 투과 용착과 UV 마킹을 한 소재로 해결하면 라벨 부착 같은 후공정을 줄일 수 있다.
- 적용 수준: 확인 필요(채택 발표 단계, 양산 시점·적용 차종 미공개). 분류는 신규 적용사례
- 확인 필요: Envalior·Hella 1차 보도자료 원문, S1 투과율, 성형 조건, 양산 개시 시점

[참고] 기간 내·직전 기간 확인했으나 핵심에서 제외한 건

- 현대차·기아 '무도장 컬러 복합재 내·외판 통합 후드'(2026 대한민국 기술대상 장관상, 12-09)는 사출 공법이 아니다. 컬러 다층 시트를 열성형한 뒤 장섬유 PU를 LFI 방식으로 적용해 내·외판을 일체화했고, 스틸 대비 약 30% 가볍다. 기아 PV5에 양산 적용됐다. [오토뷰 (한국어), 2026-12-09](https://www.autoview.co.kr/ko-kr/articles/102857) [2차 인용]
- Cumsa CE(Central Double Ejection)는 1차 이동에서 이젝터 플레이트 2세트가 함께, 2차 이동에서 상부 세트만 움직이는 중소형 금형용 기계식 2단 이젝션 유닛이다. 2026 카탈로그 신제품 목록에 올라 있으나 최초 출시 시점을 확인하지 못해 핵심에서 뺐다. [Cumsa USA, 2026-12-16 확인](https://www.cumsausa.shop/) [공식 발표]
- TCT Japan 2026(12-16 – 12-18, 도쿄 빅사이트)은 출품 분야에 금형 기술·사출성형이 포함되나, 금형용 금속 AM·컨포멀 쿨링 출품의 사전 공개는 찾지 못했다. [TCT Japan, 2026-12-16 확인](https://www.tctjapan.jp/outline_en.html) [공식 발표]
- ENGEL CPO·Sumitomo (SHI) Demag CSO 교체(2027-01-01 발효)와 SABIC 분할 브랜드 NexPoint 기사는 인사·사업 건이어서 제외했다.

[직전 호 확인 필요 항목]

- 재생재 보정 3사(시바우라기계·닛세이·JSW)의 감지 신호·보정 파라미터·효과 수치, JSW QuickAdjust 자동 적용 여부는 이번에도 공식 자료로 확인되지 않았다. JSW 공식 페이지는 다시 열람에 실패했다.
- FANUC는 IPF 출품 안내에서 ROBOSHOT SC 시리즈와 로봇, '성형에 효과적인 AI 기능', ROBOSHOT-LINKi2를 제시했으나, AI 기능의 명칭·효과는 신문광고 이미지로만 공개돼 확인 필요다. [FANUC IPF Japan 2026 출품 안내 (일본어), 2026-12-16 확인](https://www.fanuc.co.jp/ja/product/show/2026/202612ipf.html) [공식 발표]

신규 없음으로 확인: ARBURG(공식 뉴스 최신 12-01), KraussMaffei(11-18), 닛세이(12-02), 시바우라기계(제품·기술 최신 11-25), FANUC(뉴스릴리스 최신 12-02, 12-15 ROBOSHOT 페이지 갱신은 라인업 표기), Kistler(12-09 거래약관 개정), Mold-Masters(10-29). HASCO·Meusburger·Husky는 산업지 기준 기간 내 신규 없음. ENGEL 뉴스룸은 목록이 동적 로딩이라 게시일을 확인하지 못했고, Sumitomo (SHI) Demag·Haitian·스미토모중기계·LS엠트론·우진플라임과 소재 업체(SABIC·Covestro·LG화학·롯데케미칼) 공식 뉴스룸은 열람하지 못했다.

### 사출자동화·주변장치

핵심 1건(WITTMANN · ESOX-PLAST)은 위 요약에 정리했다.

**[Absolute Robot Inc.(ARI)] FANUC 6축 로봇 사출셀 연동 패키지 — 자체 제어박스로 EUROMAP 78 신호를 받아 사이드엔트리 협조 운전, 배관·퀵체인지·초기 프로그램까지 사전 엔지니어링**

- 확인 내용: FANUC 공인 SI인 ARI는 FANUC 로봇과 사출기를 통합하는 자체 제어박스를 개발했다. 기사에 따르면 이 박스가 EUROMAP 78 통신을 감지해 안전문을 연 상태의 사이드엔트리 협조 운전을 가능하게 하며, FANUC 로봇은 이 프로토콜을 기본 지원하지 않는다. 여러 로봇 크기와 사출기 구성에서 검증했고 사이드엔트리 자동화를 1주 이내에 가동한다고 밝혔다(회사 주장). EOAT 진공·공압용 밸브 매니폴드와 케이블 관리 키트(암 또는 베이스 장착), 손목부 퀵체인지 플레이트를 기본 장착한다. 금형·제품 파일과 코어풀 등 사출기 옵션, 도달 범위를 검토해 로봇 크기와 라이저 높이를 정하고, 고객이 고른 픽앤플레이스 프로그램 최대 3종과 원점·정비 위치를 미리 넣는다. 전기도면·설계도·BOM을 함께 넘겨 다른 사출기에 같은 셀을 복제할 수 있게 하며, 대응 범위는 최대 4,000 t 사출기다.
- 관련 근거: [PlasticsToday, 2026-12-10](https://www.plasticstoday.com/injection-molding/ari-streamlines-fanuc-robots-for-injection-molding) [업계 분석]. ARI 공식 보도자료 원문은 열람하지 못했다.
- 기존 대비 변화: 범용 6축 로봇을 사출셀에 붙일 때 현장마다 따로 하던 사출기 인터페이스·EOAT 배관·툴 교환·초기 티칭을 표준 부품과 사전 엔지니어링 패키지로 바꿨다.
- 생산기술 시사점: 인서트·후가공을 연계한 사이드엔트리 6축 셀에서 비용과 기간을 키우는 것은 사출기 연동과 시운전이다. 표준 제어박스와 문서 패키지는 여러 사출기에 셀을 복제할 때 표준화 수단이 된다. 안전문 개방 운전은 셀 펜스·인터록을 포함한 셀 단위 안전 요건 확인이 전제다.
- 적용 수준: 확인 필요(상용 패키지 소개, 적용 고객·대수 미공개). 분류는 기존기술 고도화
- 확인 필요: EUROMAP 78 신호 구성·안전 등급과 대응 사출기 메이커 범위, 안전 인증, '1주 이내'의 전제 조건

**[Tristar AI] Factory Foundation Models(FFM) — 소재 외관을 사전학습한 품질검사 기반 모델, 사출 성형품도 공급 대상에 넣었으나 사출 사례·수치는 미공개**

- 확인 내용: 12-14 공개. 플라스틱 필름·프레스 강판 등이 라인에서 어떻게 보이는지(반사·글레어·그림자)를 실데이터로 미리 학습해 고객 측 학습 데이터를 줄이는 산업용 AI 모델이다. 공급 대상은 프레스 강판·금속 부품, 플라스틱 필름, 연포장, 사출 성형품이다. 카메라가 설치된 적합 용도에서 첫 모델 가동 최소 1주, 튜닝 1개월 이내를 제시했다. 고객 공장 엣지 서버에서 실행되고 카메라·PLC·리젝트 장비와 연동하며, 새 결함 패턴은 품질팀에 알리고 모델 변경은 현장 승인 후 반영한다. 성과는 업체 집계로, Tier 1 부품사 3개 공장·7개 프레스 라인에서 검출 정확도 98%, 스크랩 25% 감소, 검사 인력 5,300시간 이상 절감, 처리량 3%(연 약 80만 개) 증가를 제시했고, 500개 이상 라인의 정확도는 95–99%(고객별 검증 세트 기준)라고 밝혔다. 사출 관련 근거는 공급 대상 목록과 회사 산업 페이지의 사용 사례 설명(조립 검증, 쇼트·플래시 결함 관리와 파라미터 조정)뿐이다.
- 관련 근거: [Tristar AI 보도자료(PR Newswire), 2026-12-14](https://www.prnewswire.com/news-releases/tristar-ai-unveils-factory-foundation-models-to-help-manufacturers-get-more-from-every-ton-of-steel-302966012.html) / [Tristar AI Industries 페이지, 2026-12-16 확인](https://tristar.ai/industries) [공식 발표]
- 기존 대비 변화: 품번마다 수천 장을 라벨링하고 재학습하던 방식에서, 소재 외관을 미리 학습한 기반 모델에서 출발해 부품별 튜닝만 하고 학습 결과를 새 부품·라인으로 이어 쓰는 방식으로 바꿨다(회사 주장).
- 생산기술 시사점: 사출품 외관검사 AI의 도입 병목인 품번별 학습 데이터·재학습 부담을 줄이려는 접근이다. 엣지 실행과 PLC·리젝트 연동은 취출 셀 안에서 판정·배출하는 구성에 맞고, 모델 변경의 현장 승인 절차는 품질 변경관리 요건과 맞닿아 있다. 다만 사출 결함 성능 근거가 없어 현재 자료로는 사출 적용을 판단하기 어렵다.
- 적용 수준: 확인 필요(프레스·필름은 양산 라인 적용(업체 집계), 사출 사례 미공개). 분류는 신규
- 확인 필요: 사출 고객 사례, 결함 유형별 검출률·과검출률, 판정 시간, 투명·흑색·고광택 부품 대응, 98%의 측정 조건

**[직전 호 후속] [스타세이키] 취출로봇 LM 시리즈 — 발매 보도와 함께 신 컨트롤러 STEC-700, EtherCAT, 축 모듈 공통화 등 구조 사양 추가 확인**

- 확인 내용: 12-10 산업지 보도에 따르면 스타세이키는 LM 시리즈를 발매했다. 새로 확인된 사양은 신 컨트롤러 STEC-700, EtherCAT 채용(기능 추가·원격 소프트웨어 갱신 대응), 축 간 장착 사양을 공통화한 모듈 설계(축·부품 단위 교환·유용), 알루미늄 압출 일체 단면 암, 밸런서 실린더 삭제(패킹 교환 불필요), 에너지 절감형 흡착 유닛, 동작 횟수 기반 예방보전 기능이다. 형체력 40–650 t를 3클래스 18종으로 커버한다.
- 관련 근거: [オートメーション新聞 (일본어), 2026-12-10](https://www.automation-news.jp/2026/12/111450/) [업계 분석]. 공식 보도자료(11-17자)는 회사 사이트 열람 실패로 확인하지 못했다.
- 기존 대비 변화: 컨트롤러 1대 통합 제어·제진 파라미터 실측(12-02 호)과 클래스별 가반·사이클(12-09 호)에 이어, 보전성(모듈 교환·실린더 삭제)과 통신(EtherCAT) 측면이 확인됐다.
- 생산기술 시사점: 축·부품 단위 모듈 교환과 실린더 삭제는 취출로봇 고장 때 복구 시간과 예비품 종류를 줄이는 방향이다. EtherCAT과 원격 소프트웨어 갱신은 셀 단위 기능 추가를 쉽게 하지만, 원격 접속 경로의 보안 관리가 함께 필요하다.
- 적용 수준: 확인 필요(산업지 발매 보도, 공식 판매 개시일 미확인). 분류는 신규(2026-11 발표 제품의 사양 보완)
- 확인 필요: 클래스별 스트로크 수치, 정확한 판매 개시일, 원격 갱신의 접속 방식

[참고] 기간 내 확인했으나 핵심에서 제외한 건

- 유신정기는 제품 사이트에 차세대 하이엔드 취출로봇 FE series를 게재했다. AI 티칭(특허 출원), AI 흡착압 설정, 3D 가이던스, 로봇 비전, 액티브 제진, OPC UA·EtherCAT/EtherNet/IP(옵션)를 표기했으나 게시일, IPF 출품 여부, '논스톱 성형'과의 관계는 확인하지 못했다. [유신정기 FE series (일본어), 2026-12-16 확인](https://www.yushin.com/ja/products/fe/) [공식 발표]
- BOS Intelligent Robotics는 플라스틱 용기 제조사 2곳에서 IML 로봇셀 3기(44만 달러, 2027년 상반기 납품) 후속 수주를 받았다. 셀 사양 변화가 없는 수주 건이다. [BOS 보도자료(Stockhouse 게재), 2026-12-14](https://stockhouse.com/news/press-releases/2026/12/14/bos-intelligent-robotics-division-receives-440-000-in-follow-on-orders-for-three) [공식 발표]
- WITTMANN innovations 4/2026에 실린 WX253(가반 35 kg), R9 컨트롤러, MES TEMI Next는 Fakuma(10월) 공개분 재정리여서 제외했다.

[직전 호 확인 필요 항목]

- 하모 TRX2 판매 개시일·취출 시간, 니치에츠 mQMC 가반 금형 중량·대응 톤수·교환 시간·사출기 QMC 연동, 유신정기 '논스톱 성형'의 불량품 격리·복귀 로직, 가와타 Pro Mold Stream 통신 규격, 칸네츠 SCS 연계 규격은 진전이 없었다.
- 세일러 로보프린터는 11-17 칼럼에서 理想科学의 잉크젯 엔진(Integlide)과 갠트리 로봇을 묶어 카톤 측면 최대 4면에 바코드·QR·풀컬러를 인쇄하는 구성만 확인됐고 출시일은 기재되지 않았다. [세일러 로보틱스 칼럼 (일본어), 2026-11-17](https://robotics.sailor.co.jp/topic/column/9381/) [공식 발표]

신규 없음으로 확인: Sepro(12-15 영업 인력 보강 공지), 마쓰이제작소(12-07 내방 감사), Conair(10-20), Moretto(10월), 하모(10-01), 세일러(09-30), Motan(08-30). 유신정기 뉴스 목록은 동적 로딩으로 게시일을 확인하지 못했고, 스타세이키·가와타·Hekuma(BBS Automation) 공식 페이지는 열람에 실패했으며, 알파로봇은 공식 사이트를 찾지 못했다. 칸네츠·니치에츠·Waldorf Technik·Krevera·디밀리언은 이번에 순회하지 못했다.

## 로봇제조기술 상세

### 산업·협동로봇·로봇 SW

핵심 2건(LG전자, ABB)은 위 요약에 정리했다.

**[후지쯔] Kozuchi Physical OS V1.0 — 이종·다수 로봇의 작업 분해·배정·순서화를 LLM·수리최적화·3D 트윈으로 묶고 외부 VLA를 재학습 없이 보강(12-09 발표, 직전 호 미반영)**

- 확인 내용: 행동지능, 공간지능, 멀티로봇 협조 제어의 3개 핵심 기술과 피지컬 AI 보안으로 구성된다. 행동지능은 기존 로봇 파운데이션 모델을 재학습 없이 보강한다. 다음 동작을 추론하는 동안 현재 동작을 이어가 추론 대기 정지를 줄이고, 카메라·촉각센서 없이 관절 위치와 동작 지령으로 파지 상태를 추정하며, 지시의 실행 가능성·위험성을 점검한다. 업체 평가에서 Physical Intelligence의 VLA π0.5 기준 파지·이동 작업 시간이 평균 2.4배 빨라졌다. 공간지능은 카메라·로봇 센서·설비 데이터로 3D 디지털 트윈을 만들어 사람·물체·로봇 위치를 실시간 파악한다(시뮬레이션 과제 수행 효율 약 3.4배). 멀티로봇 협조 제어는 LLM Takane가 자연어 지시를 로봇별 태스크로 분해하고, 수리최적화가 로봇 능력·가용성, 태스크 의존성, 병렬 가능성, 공용 설비 제약을 고려해 배정·순서를 만든다. 업체 벤치마크 협조 성공률은 81.3%에서 98.3%로 올랐고 계획상 총 소요시간은 약 25% 줄었다. 보안 기능은 센서 입력 조작·모델 무단 지시·제어 지령 변조 경로를 트윈에서 사전 평가하고, 탐지 시 가드레일로 위험 동작을 억제한다(업체 평가 VLA 대상 공격 탐지율 97%).
- 관련 근거: [후지쯔 보도자료, 2026-12-09](https://global.fujitsu/en-global/pr/news/2026/12/09-01) [공식 발표] / [EE Times Japan (일본어), 2026-12-11](https://eetimes.itmedia.co.jp/ee/spv/2612/11/news036.html) [업계 분석]
- 기존 대비 변화: 2025-12 Kozuchi Physical AI 1.0의 후속이다. 단일 로봇 중심에서 다수 이종 로봇의 작업 배정·순서화, 디지털 트윈, 보안 가드레일을 하나의 플랫폼으로 묶었고, 외부 VLA를 감싸는 미들웨어 구조를 택했다.
- 생산기술 시사점: 셀 단위 티칭이 아니라 공정 단위로 작업 배정·순서를 최적화하는 구조다. 공용 지그·설비 제약과 병렬성을 명시적으로 다뤄, 다품종 조립·키팅·검사 라인의 사양 변경 때 재계획 부담을 줄이는 방향이다. '추론 중 동작 지속'은 VLA 적용 시 추론 대기로 인한 사이클 손실이라는 실무 과제와 직결된다. 수치는 모두 업체 평가·벤치마크·시뮬레이션이며 실공장 검증 전이다.
- 적용 수준: 기술자료. 분류는 기존기술 고도화
- 확인 필요: 지원 로봇 브랜드·제어 인터페이스, 벤치마크 과제 구성, 실환경 검증 파트너·일정, 제공 형태

[직전 호 확인 필요 항목 보완]

- Rockwell FactoryTalk Conductor는 기간 내 신규 발표가 없었으나, 공식 제품 페이지에 제공 시점이 2027년 1분기로 표기돼 있다. 출시 시 연동 대상은 Studio 5000 Logix Designer, Logix Echo, Emulate3D, FactoryTalk Optix이고, FactoryTalk Design Studio·Historian·Plex·Fiix는 순차 추가 예정이다. LLM은 프런티어 모델, Nemotron 등 오픈 웨이트 모델, Rockwell 호스팅 모델 중에서 고른다. PLC 생성 언어와 대상 컨트롤러 기종은 명시되지 않았다. [Rockwell Automation FactoryTalk Conductor 제품 페이지, 2026-12-16 확인](https://www.rockwellautomation.com/en-au/products/software/factorytalk/conductor.html) [공식 발표]
- NVIDIA GR00T 2는 12-16 확인 시에도 'Code Available in December' 표기가 유지됐고 라이선스는 공개되지 않았다. [NVIDIA GEAR GR00T 2, 2026-12-16 확인](https://research.nvidia.com/labs/gear/gr00t-2) [공식 발표]
- 야스카와 MOTOMAN NEXT-NHC10DE의 VLA·AI 에이전트 데모 내용은 이번에도 확인하지 못했다. 사양은 팔당 가반 10 kg, 최대 리치 1,091 mm, AI 실행환경을 표준 탑재한 YNX1000 컨트롤러가 추가로 확인됐다. [MONOist (일본어), 2026-12-03](https://monoist.itmedia.co.jp/mn/articles/2612/03/news051.html) [업계 분석]
- 정정: 직전 호 [참고]에 신제품처럼 적은 SICK 안전 라이트커튼 확장 모듈 가운데 DMM4는 2025-03 업계지에 제품 소개가 실린 2025년 출시 제품이다. DCM4의 최초 출시일은 여전히 확인 필요다. [GIT SECURITY, 2025-03-26](https://git-sicherheit.de/en/products/sick-extension-module-dmm4) [업계 분석]

[참고] 기간 내 확인했으나 핵심에서 제외한 건

- 오므론은 SEMICON Japan 2026(12-09 – 12-11)에서 반송 로봇·스테이지의 센서로 기판을 1매씩 휨 형상 측정하고 그 값으로 반송 궤적을 보정하는 EFEM용 DPS2를 소개했다. 반도체 전용이며 정량 성능은 공개되지 않았다. '개체별 측정 → 로봇 경로 보정'을 반송 단계에 내장한 구조다. [MONOist (일본어), 2026-12-10](https://monoist.itmedia.co.jp/mn/articles/2612/10/news051.html) [업계 분석]
- Black Forest Labs의 mimic robotics 인수(12-10)와 Teradyne Robotics의 Dobot 상대 유럽 특허 소송(12-10 공지)은 M&A·법적 분쟁이어서 제외했다.

신규 없음으로 확인: Universal Robots/Teradyne Robotics(12-10 특허 소송 공지, 직전 기술 발표 11-24), 가와사키중공업 로봇 뉴스룸(11-27 Beckhoff MOU), ABB(공식 뉴스 최신 2026-10, RobotDriver 공식 원문 미확인). FANUC AI 용접 에이전트의 12월 말 출하 예정(2026-09 발표)은 검색 결과로만 확인돼 다음 주 출하 여부를 확인한다. KUKA·Siemens·Beckhoff·Epson·Denso·Nachi·Stäubli·미쓰비시전기, 레인보우로보틱스·뉴로메카·한화로보틱스·Techman·AUBO, 시뮬레이션 SW(Visual Components·RoboDK·ROBOGUIDE·KUKA.Sim·MotoSim·Isaac Sim)는 검색 기준 기간 내 신규 발표를 찾지 못했고 뉴스룸은 열람하지 못했다. 두산로보틱스·야스카와 공식 뉴스 목록도 열람에 실패했다.

### 물류·휴머노이드·EOAT

핵심 1건(세레스 AIROB)은 위 요약에 정리했다.

**[Ti5 Robot(钛虎机器人)] 휴머노이드 관절모듈 자동 조립라인 10개 전량 양산 가동 — 라인당 90초에 1개, 출하 전 전수 시험과 볼트 단위 체결 이력 추적**

- 확인 내용: 12-11 발표. 상하이 공장의 관절모듈 자동 조립라인 10개가 모두 양산에 들어갔고, 라인당 90초마다 모듈 1개가 나온다. 모터·감속기·위치센서·구동 전자를 한 모듈로 조립하며, 조립과 검사를 한 공정으로 자동화했다. 출하 전 전수 시험과 볼트 단위 조립 이력 추적을 하고, 완성 로봇은 24시간 내구 시험을 거친다. 공장은 8만 m², 설비 1,000대 이상이며, 부품·모터 내재화로 모듈 원가를 60% 이상 낮췄다고 밝혔다(사측). 제품군은 Lite-1(외경 40–80 mm 5종, 축길이 최대 22.5% 단축)과 Core-1(40–120 mm 6종, 토크센서 내장 힘제어 옵션)이다. 연간 생산능력은 공개하지 않았다.
- 관련 근거: [Ti5 Robot 보도자료(PR Newswire, TNGlobal 게재), 2026-12-11](https://technode.global/prnasia/ti5-robot-brings-all-10-automated-joint-module-assembly-lines-into-production/) [공식 발표]
- 기존 대비 변화: 2025년부터 구축한 자체 공장의 10개 라인이 전량 가동됐다. 고객사의 잦은 설계 변경에 대응해 규격 패밀리를 정해 놓고 자동 조립·인라인 전수 시험·체결 이력 추적 체제로 생산한다.
- 생산기술 시사점: 보도자료가 인용한 업계 분석 기준 휴머노이드 BOM의 40–60%를 차지하는 액추에이터 생산이 자동차 전동 부품의 조립·EOL 시험 라인과 같은 방식으로 옮겨가고 있다. 휴머노이드나 관절모듈을 조달할 때 시험 항목과 이력 추적 범위가 공급사 품질 평가 항목이 된다.
- 적용 수준: 양산(로봇 부품 생산). 분류는 신규 적용사례
- 확인 필요: 월 생산량·가동률·수율, 시험 항목, 원가 절감 산정 기준

**[에이로봇 · 산업통상부] 이족 휴머노이드 금속가공 공장 실증 — 안전펜스 규정 특례로 2026-02부터 운영, 정부는 실증 데이터를 휴머노이드 안전기준 제정 근거로 활용 방침**

- 확인 내용: 산업통상부는 12-11 '산업 규제혁신 성과 보고회'에서 에이로봇의 이족보행 휴머노이드가 2026-02부터 금속가공 공장에서 고중량물 취급·위험 환경 작업을 실증 중이라고 공개했다. 2025-09 특례 승인 사유는 이족 휴머노이드에 맞는 기준·안전규정이 없다는 점이었고, 정부는 실증 데이터를 안전기준 제정 근거로 쓸 방침이다. 투입 대수·작업 시간·오류율은 공개되지 않았다. 앞서 10-13 산업부 자료에는 현행 규칙이 고정형 로봇을 전제로 안전펜스를 의무화하고 있다는 점과, 로브로스 휴머노이드 20대의 자동차 차체부품 안착 등 실증 특례 승인이 함께 담겼다.
- 관련 근거: [글로벌이코노믹 (한국어), 2026-12-12](https://www.g-enews.com/article/IT-Science/2026/12/202612120956539104fbbec65dfb_1) [2차 인용] / [산업통상부 보도자료 (한국어), 2026-10-13](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172285/view?pageIndex=2) [공식 발표]
- 기존 대비 변화: 펜스 규정 때문에 막혀 있던 이동형 휴머노이드의 국내 제조 현장 배치가 특례로 약 10개월 운영됐고, 이를 안전기준 제정과 연계하겠다는 방침이 공식화됐다.
- 생산기술 시사점: 국내 제조 현장에 이동형 휴머노이드를 들이려면 펜스 의무 개정과 휴머노이드 안전기준 제정이 선행돼야 한다. 특례 실증 데이터가 분리 방식·속도·힘 제한 같은 배치 요건 초안에 반영될 가능성이 있다 [추정].
- 적용 수준: 파일럿(규제특례 실증). 분류는 신규 적용사례
- 확인 필요: 산업부 12-11 자료 원문, 공장명·성과 지표, 기준 제정 일정

**[직전 기간 미반영] [AgiBot(智元) · 领益智造] 精灵 G2 — AOI 치수검사 라인 트레이 상하역에 고객사가 직접 배치, 개봉 1주 만에 라인 병입**

- 확인 내용: G2가 领益智造(Lingyi iTech)의 AOI 치수검사 라인에서 트레이 상하역을 맡아 수일째 연속 작업 중이다. 智元 엔지니어의 현장 상주 없이 领益 팀이 직접 배치했고, 智元은 범용 하드웨어, OTA를 지원하는 메인 소프트웨어, 시뮬레이션·데이터 수집·학습·배포·튜닝용 툴체인 Genie Studio를 제공했다. 투입 대수·처리량·성공률은 공개되지 않았다.
- 관련 근거: [财闻 (중국어), 2026-12-09](https://www.caiwennews.com/article/1739660.shtml) [2차 인용] / [OFweek 智财社 (중국어), 2026-12-11](https://mp.ofweek.com/ai/a856714199647) [업계 분석]
- 기존 대비 변화: 11-25 호의 JCET 사례는 智元 주도 시운행이었다. 이번에는 배치 주체가 고객 생산기술 조직으로 바뀌었다. OFweek은 '1주 병입'이 개봉 즉시 사용 가능성을 보여줄 뿐, 고객 생산 KPI 기반 가동과는 구분해야 한다고 지적했다.
- 생산기술 시사점: 툴체인 기반 고객 자체 배치는 도입 측에 데이터 수집·모델 튜닝 역량을 요구한다. 공급사 엔지니어 상주형보다 초기 비용은 낮지만, 공정 변경 때 재학습 책임이 고객에게 넘어온다.
- 적용 수준: 파일럿. 분류는 신규 적용사례
- 확인 필요: 智元 공식 원문, 투입 대수·택트, 정규 생산 전환 여부

**[직전 기간 미반영] [LOXXESS · UBTech · PUDU] 휴머노이드 Cruzr S2와 AMR MP2000의 KLT 팔레타이징 파일럿 — 기존 동선·선반 높이를 유지한 채 적층·반송을 분담**

- 확인 내용: 계약물류사 LOXXESS는 체코 Bor 거점에서 시험을 시작했다(보도자료 12-08). 휴머노이드가 적재 완료된 KLT를 팔레트에 쌓고, AMR이 빈 팔레트 공급과 만재 팔레트의 출하 구역 반송을 맡는다. Cruzr S2는 키 176 cm, 양팔 15 kg, 손당 7.5 kg 파지이고, MP2000은 최대 2,000 kg, 3D LiDAR 등 다층 안전 센서를 갖췄다. 성과는 공개되지 않았다.
- 관련 근거: [LOGISTIK HEUTE (독일어, 영문 자동번역판), 2026-12 게재](https://logistik-heute.de/en/news/palletizing-loxxess-tests-interaction-between-amrs-and-humanoid-robots-297026.html) [2차 인용]
- 기존 대비 변화: 전용 팔레타이저 셀 대신 휴머노이드(적층)와 AMR(반송)이 일을 나누는 구성을 기존 레이아웃에서 시험한다.
- 생산기술 시사점: KLT 적층은 부품 납입·라인사이드 물류의 표준 작업이다. 레이아웃을 바꾸지 않아도 되지만 손당 7.5 kg 한계로 중량 KLT에는 적용이 어렵고, 처리량이 공개되지 않아 전용 팔레타이저와 비교할 수 없다.
- 적용 수준: 파일럿. 분류는 신규 적용사례
- 확인 필요: 처리량·작업자 개입 횟수, 화주 업종, 원문 보도자료

[직전 호 확인 필요 항목 보완]

- Geek+ Gino 1은 공식 발표 원문(12-09)에서 '여러 업계 선도 고객의 실제 창고 현장'에서 운영 검증하는 용도이며 AMR 플릿·로봇팔 피킹 스테이션과 연계한다고 밝혔다. 고객 업종·출하 대수는 미공개이고 제조 현장 포함 여부는 적혀 있지 않다. [Geekplus 보도자료(WebDisclosure 게재), 2026-12-09](https://www.webdisclosure.com/press-release/geekplus-gino-1-humanoid-robot-ships-in-batches-less-than-five-months-after-debut-lJHRTQtOy4T) [공식 발표]
- 현대차·기아 모바일 로봇 플랫폼 모베드(MobED) 양산 1호는 현대차 뉴스룸 기준 11-30 한국원자력환경공단 시설 순찰용으로 인도됐다. 제조 공정 적용은 아니다. [Hyundai Newsroom, 2026-11-30](https://hyundai.com/worldwide/en/newsroom/detail/0000001312) [공식 발표]
- 继巧智能·LinkerBot 스테이션 대수·사이클, PIA·Siemens I-Bot 라인 제어 연동, 중국 휴머노이드 강제성 국가표준 확정(의견수렴 12-09 종료), 다리형 로봇 수출허가(12-29 시행) 운용 세칙은 진전을 확인하지 못했다.

[참고] 기간 내·직전 기간 확인했으나 핵심에서 제외한 건

- Agility Robotics는 Digit 5를 CES 2027에서 공개하고 2027년 상반기 얼리 액세스, 2027년 말 일반 출시 일정을 밝혔다. 유료 제조 프로그램 고객 3곳을 언급했으나 고객명은 공개하지 않았다(전시 예고). [Agility Robotics, 2026-12-15](https://www.agilityrobotics.com/content/agility-robotics-to-showcase-next-generation-humanoid-robot-digit-5-at-ces-2027) [공식 발표]
- 银河通用(Galbot)은 12-09 생태대회에서 누적 완전자율 작업 100만 시간, 산업 현장 500곳, 안정 납품률 99%(업체 집계)를 '공업 응용 상시운영 지수'로 제시했다. 현장 정의·원격 개입 포함 여부 등 산정 기준이 공개되지 않아 업체 간 비교에는 쓰기 어렵다. [新浪科技 (중국어), 2026-12-09](https://finance.sina.com.cn/roll/2026-12-09/doc-inkcptsf2697352.shtml) [2차 인용]
- 위로보틱스는 52자유도 바퀴형 휴머노이드 ALLEX-02를 CES 2027에서 공개하고 2027년 국내 공급, 2028년 양산을 계획한다고 밝혔다(공개 예고). [서울경제 (한국어), 2026-12-14](https://m.sedaily.com/article/20126239) [2차 인용]

신규 없음으로 확인: OMRON Robotics(11-19 LD 시리즈), Figure(09-30), Apptronik(11-17), Zimmer(제품 뉴스 08-26), SCHUNK(12월 CTO 인터뷰, 11월 선형축), Robotiq(12-14 교육성 블로그), OnRobot·MiR(기간 내 항목 없음), Geek+(12-09 이후 없음). Boston Dynamics·Festo·SMC·Piab·ATI·DESTACO·Gimatic·Locus·AutoStore·Agilox·Seegrid·OTTO·Zebra·Tesla Optimus·Unitree·Sanctuary AI·Fourier는 뉴스룸을 직접 확인하지 못했다.

## 금주 변동 포인트

| 구분 | 내용 | 생산기술 관점 |
|------|------|-------------|
| 기술 변화 | 사출: 미세발포+동적 금형온도·GCP 조합 시연(ENGEL·Trexel), FANUC 6축 사이드엔트리 셀 표준 패키지(ARI), 사전학습 외관검사 기반 모델(Tristar AI) / 로봇: VLA 소프트웨어 제3자 AI 안전 인증(LG전자 UL 3115), 범용 언어·ROS 2 외부 제어와 텔레오퍼레이션 데이터 수집(ABB RobotDriver), 이종 로봇 작업 배정 플랫폼(후지쯔) | 학습형 제어를 기존 컨트롤러·안전 체계 위에 얹는 인터페이스·검증 계층이 정비되는 단계. 사출은 공정 조합과 셀 표준화가 중심 |
| 업체 변화 | 완성차 OEM의 로봇 브랜드화·외부 공급(세레스 AIROB), 로봇 OEM의 외부 개발 도구 개방(ABB), 사출 주변기기 업체의 버퍼 모듈 상품화(WITTMANN) | 로봇 공급 주체가 로봇 전문 업체에서 완성차·부품사로 넓어지고, 로봇 OEM은 외부 AI 도구 연결을 경쟁 요소로 삼음 |
| 적용사례 변화 | 양산: ESOX-PLAST 시트 래치 셀(24/5 무인), Ti5 관절모듈 자동 조립라인 10개 / 파일럿: LG 테네시 공장 VLA PoC, 세레스 공장 검사·물류 로봇, 에이로봇 금속가공 공장 실증, AgiBot G2 고객 자체 배치, LOXXESS KLT 팔레타이징 / 전시 데모: foammelt days 발포 시연 | 휴머노이드 적용 공정은 검사·트레이 상하역·KLT 적층 같은 저빈도·비정형 물류에 집중 |
| 표준·규제 변화 | UL 3115(2025-10 공표)의 산업용 로봇 AI 소프트웨어 첫 적용, 국내 이족 휴머노이드 규제특례 실증의 안전기준 연계 방침 | AI 소프트웨어 거버넌스 증빙과 기존 기계 안전(ISO 10218·펜스 규정)이 별도 축으로 요구됨 |
| 확인 필요 | 재생재 보정 3사 수치, JSW QuickAdjust, 스타세이키 LM 스트로크·판매일, 유신정기 FE series 게시일, ABB RobotDriver 공식 원문, LG PoC 정량 결과, 세레스 W11 형태·대수, Tristar AI 사출 사례 | 업체 원문과 CES 2027 사전 공개로 보완 |

## 다음 주 모니터링 항목

| 우선순위 | 모니터링 항목 | 카테고리 | 확인 목적 |
|---------|-------------|---------|----------|
| 1 | TCT Japan 2026(12-16 – 12-18) 결과 | 금형·적층제조 | 금형용 금속 AM·컨포멀 쿨링 적용 사례와 냉각 시간·사이클 수치 |
| 2 | ABB RobotDriver 공식 발표·제공 조건 | 로봇 SW | 공식 원문, 제공 개시일, 지원 기종, EGMC 주기·안전 기능 연동 |
| 3 | LG전자 UL 3115 후속(CES 2027 CLOiD 포함) | 로봇 AI·인증 | PoC 공정·성공률, 인증 범위·유지 조건 |
| 4 | 세레스 AIROB 공식 자료 | 휴머노이드·이동로봇 | W11 형태·투입 대수·공정 지표, 외부 공급 섀시 플랫폼 사양 |
| 5 | NVIDIA GR00T 2 코드 공개(12월 예정), FANUC AI 용접 에이전트 출하(12월 말 예정) | 로봇 SW | 공개 범위·라이선스, 출하 여부와 적용 공정 |
| 6 | 중국 다리형 로봇 수출허가 시행(12-29)·휴머노이드 강제표준 확정 | 표준·규제 | 운용 세칙, 2B905 완성기 제외 조항 해석, 제정 계획 확정 여부 |
| 7 | 스타세이키 LM·유신정기 FE series 공식 자료 | 취출로봇 | LM 스트로크·판매일, FE series 게시일·AI 티칭 내용 |
| 8 | CES 2027 제조 로봇 사전 공개 | 휴머노이드·협동로봇 | Agility Digit 5 제조 고객 사례, 바퀴형 휴머노이드의 제조 적용 사양 |

## 출처

### 사출성형기술

- [WITTMANN, innovations 4/2026 PDF, 2026-12-15](https://www.wittmann-group.com/sites/default/files/2026-12/innovations-26-04-en.pdf)
- [WITTMANN, Issue 4/2026 of innovations, 2026-12-15](https://wittmann-group.com/en/issue-42026-innovations)
- [PlasticsToday, Foaming Momentum Builds at Engel Foammelt Days, 2026-12-10](https://www.plasticstoday.com/injection-molding/foaming-momentum-builds-at-engel-foammelt-days)
- [ENGEL, Foam injection moulding from A to Z at the foammelt days 2024, 2024-11-18](https://www.engelglobal.com/en/gb/company/media-center/news-press/foam-injection-moulding-from-a-to-z-at-the-foammelt-days-2024)
- [PlasticsToday, Envalior compounds advance Hella radomes, 2026-12-14](https://www.plasticstoday.com/automotive-mobility/envalior-compounds-advance-hella-radomes)
- [BIS Infotech, Hella Selects Envalior PBT for Low-Warpage and Laser-Transparent ADAS Radar Radomes, 2026-12-11](https://www.bisinfotech.com/hella-selects-envalior-pbt-for-low-warpage-and-laser-transparent-adas-radar-radomes/)
- [Envalior, PBT 레이저 투과 용착 컴파운드 확대 보도자료, 2024-10-15](https://www.envalior.com/en-us/insights/press-release/2024-10-15-envalior-expands-pbt-compounds-for-laser-transmission-welding)
- [오토뷰 (한국어), 현대차·기아 무도장 컬러 복합재 후드 보도, 2026-12-09](https://www.autoview.co.kr/ko-kr/articles/102857)
- [Cumsa USA, 2026 카탈로그 신제품 목록, 2026-12-16 확인](https://www.cumsausa.shop/)
- [TCT Japan, 전시 개요, 2026-12-16 확인](https://www.tctjapan.jp/outline_en.html)
- [FANUC (일본어), IPF Japan 2026 출품 안내, 2026-12-16 확인](https://www.fanuc.co.jp/ja/product/show/2026/202612ipf.html)
- [PlasticsToday, ARI streamlines Fanuc robots for injection molding, 2026-12-10](https://www.plasticstoday.com/injection-molding/ari-streamlines-fanuc-robots-for-injection-molding)
- [Tristar AI 보도자료(PR Newswire), Tristar AI Unveils Factory Foundation Models, 2026-12-14](https://www.prnewswire.com/news-releases/tristar-ai-unveils-factory-foundation-models-to-help-manufacturers-get-more-from-every-ton-of-steel-302966012.html)
- [Tristar AI, Industries, 2026-12-16 확인](https://tristar.ai/industries)
- [オートメーション新聞 (일본어), 스타세이키 LM 시리즈 발매 보도, 2026-12-10](https://www.automation-news.jp/2026/12/111450/)
- [유신정기 (일본어), FE series 제품 페이지, 2026-12-16 확인](https://www.yushin.com/ja/products/fe/)
- [BOS 보도자료(Stockhouse 게재), IML 로봇셀 후속 수주, 2026-12-14](https://stockhouse.com/news/press-releases/2026/12/14/bos-intelligent-robotics-division-receives-440-000-in-follow-on-orders-for-three)
- [세일러 로보틱스 (일본어), 로보프린터 칼럼, 2026-11-17](https://robotics.sailor.co.jp/topic/column/9381/)

### 로봇제조기술

- [LG전자 보도자료(PR Newswire), LG Electronics Earns World's First UL 3115 Certification for Robot AI Software, 2026-12-14](https://www.prnewswire.com/news-releases/lg-electronics-earns-worlds-first-ul-3115-certification-for-robot-ai-software-302966217.html)
- [ZDNet Korea (한국어), LG전자 로봇 AI UL 3115 인증 보도, 2026-12-14](https://zdnet.co.kr/view/?no=20261214084352)
- [UL Solutions (한국어), UL 3115 AI 안전 인증 서비스, 2026-12-16 확인](https://www.ul.com/ko/services/ul-3115-ai-safety-certification-services-ai-enabled-products)
- [UL Solutions, Safety of AI-Enabled Consumer and Commercial Robots, 2026-12-16 확인](https://www.ul.com/services/safety-ai-enabled-consumer-and-commercial-robots)
- [The Robot Report, ABB wants AI developers to put its robots to work, 2026-12-15](https://www.therobotreport.com/abb-wants-ai-developers-to-put-its-robots-to-work/)
- [ABB, AI 로봇 애플리케이션 학습·배포 발표, 2026-10](https://www.abb.com/global/en/news/139391/prsrl-abb-robotics-enables-anyone-to-train-deploy-and-optimize-ai-powered-robotics-applications)
- [电子工程专辑 (중국어), 赛力斯发布物理AI品牌AIROB, 2026-12-14](https://www.eet-china.com/news/202612142086.html)
- [上海证券报(东方财富网 게재) (중국어), 车企竞逐机器人赛道 产业链公司积极卡位, 2026-12-16](https://finance.eastmoney.com/a/202612163956173420.html)
- [CnEVPost, Seres launches AIROB robotics brand, 2026-12-15](https://cnevpost.com/2026/12/15/seres-launches-airob-robotics-brand/)
- [후지쯔, Fujitsu develops Fujitsu Kozuchi Physical OS V1.0, 2026-12-09](https://global.fujitsu/en-global/pr/news/2026/12/09-01)
- [EE Times Japan (일본어), 후지쯔 Physical OS 보도, 2026-12-11](https://eetimes.itmedia.co.jp/ee/spv/2612/11/news036.html)
- [Rockwell Automation, FactoryTalk Conductor 제품 페이지, 2026-12-16 확인](https://www.rockwellautomation.com/en-au/products/software/factorytalk/conductor.html)
- [NVIDIA GEAR, GR00T 2, 2026-12-16 확인](https://research.nvidia.com/labs/gear/gr00t-2)
- [MONOist (일본어), 야스카와 MOTOMAN NEXT-NHC10DE 판매 개시 보도, 2026-12-03](https://monoist.itmedia.co.jp/mn/articles/2612/03/news051.html)
- [GIT SECURITY, SICK Extension Module DMM4, 2025-03-26](https://git-sicherheit.de/en/products/sick-extension-module-dmm4)
- [MONOist (일본어), 오므론 DPS2 SEMICON Japan 2026 출품 보도, 2026-12-10](https://monoist.itmedia.co.jp/mn/articles/2612/10/news051.html)
- [Ti5 Robot 보도자료(TNGlobal 게재), Ti5 Robot Brings All 10 Automated Joint Module Assembly Lines into Production, 2026-12-11](https://technode.global/prnasia/ti5-robot-brings-all-10-automated-joint-module-assembly-lines-into-production/)
- [글로벌이코노믹 (한국어), 산업 규제혁신 성과 보고회 보도, 2026-12-12](https://www.g-enews.com/article/IT-Science/2026/12/202612120956539104fbbec65dfb_1)
- [산업통상부 (한국어), 규제특례 승인 보도자료, 2026-10-13](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172285/view?pageIndex=2)
- [财闻 (중국어), 智元精灵G2 领益智造 라인 투입 보도, 2026-12-09](https://www.caiwennews.com/article/1739660.shtml)
- [OFweek 智财社 (중국어), 휴머노이드 공장 투입 분석, 2026-12-11](https://mp.ofweek.com/ai/a856714199647)
- [LOGISTIK HEUTE (독일어, 영문판), LOXXESS tests interaction between AMRs and humanoid robots, 2026-12](https://logistik-heute.de/en/news/palletizing-loxxess-tests-interaction-between-amrs-and-humanoid-robots-297026.html)
- [Geekplus 보도자료(WebDisclosure 게재), Gino 1 Humanoid Robot Ships in Batches, 2026-12-09](https://www.webdisclosure.com/press-release/geekplus-gino-1-humanoid-robot-ships-in-batches-less-than-five-months-after-debut-lJHRTQtOy4T)
- [Hyundai Newsroom, MobED 양산 1호 인도, 2026-11-30](https://hyundai.com/worldwide/en/newsroom/detail/0000001312)
- [Agility Robotics, Agility Robotics to Showcase Next-Generation Humanoid Robot Digit 5 at CES 2027, 2026-12-15](https://www.agilityrobotics.com/content/agility-robotics-to-showcase-next-generation-humanoid-robot-digit-5-at-ces-2027)
- [新浪科技 (중국어), 银河通用 생태대회 보도, 2026-12-09](https://finance.sina.com.cn/roll/2026-12-09/doc-inkcptsf2697352.shtml)
- [서울경제 (한국어), 위로보틱스 ALLEX-02 공개 예고, 2026-12-14](https://m.sedaily.com/article/20126239)
