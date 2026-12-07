import ProjectHeader from '../components/ProjectHeader'
import TroubleCard from '../components/TroubleCard'
import {
  BeforeAfter,
  Bullets,
  Expand,
  Features,
  Figure,
  Overview,
  Retrospect,
  RoleSplit,
  Section,
  SectionNav,
  StatCard,
  Sub,
} from '../components/ui'

/** 요청 한 건이 지나가는 길: 내가 맡은 서비스만 강조 */
function ArchDiagram() {
  const box = 'rounded-md border border-slate-300 bg-white px-4 py-3 text-center'
  const arrow = <div className="text-center text-xl text-slate-300">↓</div>
  const services: { name: string; mine?: boolean }[] = [
    { name: 'user' },
    { name: 'store' },
    { name: 'product' },
    { name: 'order (Saga)' },
    { name: 'review' },
    { name: 'payment', mine: true },
    { name: 'settlement', mine: true },
    { name: 'admin', mine: true },
    { name: 'chat', mine: true },
  ]
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-5 sm:p-6">
      <div className="mx-auto max-w-3xl space-y-2">
        <div className={box}>
          <div className="font-semibold text-ink">브라우저 → Vercel(React) → Route 53, NLB(443)</div>
          <div className="mt-1 text-[0.9rem] text-slate-500">도메인, 인증서, 고정 IP는 상시 유지하고 클러스터만 매일 재생성</div>
        </div>
        {arrow}
        <div className={box}>
          <div className="font-semibold text-ink">gateway</div>
          <div className="mt-1 text-[0.9rem] text-slate-500">토큰 검증, 사용자 헤더 주입, 요청 제한, 타임아웃</div>
        </div>
        {arrow}
        <div className="rounded-md border border-slate-300 bg-white p-4">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {services.map((s) => (
              <div
                key={s.name}
                className={
                  'rounded px-2 py-2 text-center text-sm font-semibold ' +
                  (s.mine ? 'bg-accent-soft text-accent-deep' : 'bg-slate-100 text-slate-600')
                }
              >
                {s.name}
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-sm text-slate-500">
            동기 호출은 1홉(타임아웃, 서킷), 나머지는 이벤트 | <b className="text-accent-deep">색칠한 칸이 내 담당</b>
          </p>
        </div>
        {arrow}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className={box}>
            <div className="font-semibold text-ink">데이터</div>
            <div className="mt-1 text-[0.9rem] text-slate-500">MySQL 1대에 서비스별 스키마, Redis</div>
          </div>
          <div className={box}>
            <div className="font-semibold text-ink">이벤트</div>
            <div className="mt-1 text-[0.9rem] text-slate-500">아웃박스 → SNS → SQS(+DLQ) → 서비스, Lambda</div>
          </div>
          <div className={box}>
            <div className="font-semibold text-ink">운영</div>
            <div className="mt-1 text-[0.9rem] text-slate-500">Terraform, Argo CD, Prometheus, Loki, Zipkin, Grafana</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** 부하테스트 1차 → 2차 비교 표 */
function LoadTestTable() {
  const rows: { item: string; before: string; fix: string; after: string }[] = [
    { item: '재고 10개에 100명 동시 주문', before: '성공 10, 초과 판매 0', fix: '그대로', after: '성공 10, 초과 판매 0' },
    { item: '동시 주문 500 오류', before: '71 / 100', fix: '주문번호 원자 발급', after: '0 / 100' },
    { item: '채팅 왕복 p95 (500 연결)', before: '1.95s', fix: '알림과 채팅 스레드 분리', after: '87ms' },
    { item: 'DB 연결 최대', before: '151(상한), 거부 1', fix: '연결 수 계산, 상한 300', after: '171 / 300, 거부 0' },
    { item: '30분 혼합 (동시 200명)', before: 'p95 94ms, 500 76건', fix: '위 수정 + 이중화', after: 'p95 88ms, 500 0건' },
    { item: '파드 삭제 중 구매', before: '미측정', fix: '레플리카 2, 노드 분산, PDB', after: '5xx 0건 (10만 요청)' },
  ]
  return (
    <div className="overflow-x-auto rounded-md border border-slate-200">
      <table className="w-full min-w-[640px] text-left text-base">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-sm text-slate-500">
            <th className="px-4 py-3 font-semibold text-ink">항목</th>
            <th className="px-4 py-3 font-semibold">1차 (11/4~5)</th>
            <th className="px-4 py-3 font-semibold">고친 것</th>
            <th className="px-4 py-3 font-semibold text-accent-deep">2차 (11/6~7)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.item}>
              <td className="px-4 py-3 font-medium text-slate-700">{r.item}</td>
              <td className="px-4 py-3 text-slate-600">{r.before}</td>
              <td className="px-4 py-3 text-slate-500">{r.fix}</td>
              <td className="px-4 py-3 font-semibold text-accent-deep">{r.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Gotgan() {
  return (
    <>
      <ProjectHeader
        name="곳간 (GOTGAN)"
        tagline="Project 01 | MSA 멀티 스토어 오픈마켓"
        description={
          <>
            Spring Boot 마이크로서비스 10개를 Terraform으로 만든 AWS EKS에 배포한 최종 프로젝트입니다.
            <br />
            팀장으로 <b>AWS 인프라와 결제, 정산, 관리자, 채팅</b>을 맡았고, 완성 뒤 k6로{' '}
            <b>측정 → 수정 → 재측정</b>을 반복했습니다.
          </>
        }
        meta={[
          { label: '기간', value: '2026.10 – 2026.11 (6주)' },
          { label: '팀 구성', value: '3명 (팀장, 서비스 수직 분할)' },
          { label: '담당', value: 'AWS 인프라, 결제, 정산, 관리자, 채팅' },
          { label: '과정', value: 'SeSAC 영등포캠퍼스 8기 최종 (최우수팀, 우수 프로젝트상)' },
        ]}
        stacks={[
          'Java 21',
          'Spring Boot 4.1',
          'Spring Cloud Gateway',
          'Resilience4j',
          'MySQL 8.4',
          'Redis 7',
          'Keycloak',
          'AWS EKS',
          'Lambda',
          'SNS/SQS',
          'Terraform',
          'Helm',
          'Argo CD',
          'Prometheus',
          'Loki',
          'Grafana',
          'Zipkin',
          'React + TypeScript',
          'k6',
        ]}
        links={[
          { label: 'Backend GitHub', href: 'https://github.com/sesac-final-1/gotgan-backend' },
          { label: 'Frontend GitHub', href: 'https://github.com/sesac-final-1/gotgan-frontend' },
          { label: 'Infra GitHub', href: 'https://github.com/sesac-final-1/gotgan-config' },
        ]}
      />

      <SectionNav
        items={[
          { id: 'overview', label: '개요' },
          { id: 'result', label: '핵심 성과' },
          { id: 'features', label: '구현 기능' },
          { id: 'architecture', label: '전체 구성' },
          { id: 'troubleshooting', label: '트러블슈팅' },
          { id: 'collab', label: '문서, AI, 협업' },
          { id: 'retrospect', label: '회고' },
        ]}
      />

      <Section id="overview" no="01" title="개요">
        <Overview
          background={
            <>
              작은 가게가 입점해 상품을 팔고 주간 정산을 받기까지 한 흐름을 MSA로 구현
              <Sub
                items={[
                  '목표 1: 서비스 하나가 멈춰도 나머지는 계속 동작 (장애 격리)',
                  '목표 2: 주문, 결제, 정산은 중간에 끊겨도 어긋나지 않게 (정합성)',
                ]}
              />
            </>
          }
          flow={['입점 신청', '상품 등록', '주문, 결제 (Saga)', '배송, 리뷰', '주간 정산']}
          role={
            <>
              <b>팀장</b> | AWS 인프라(Terraform), payment, settlement, admin, chat, Lambda 4개, QA와
              부하테스트, 모니터링 화면
            </>
          }
        />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard value="10개" label="Spring Boot 서비스 + Lambda 5개" />
          <StatCard value="525개" label="머지된 PR (내 PR 275개)" />
          <StatCard value="2,278개" label="테스트 케이스" />
          <StatCard value="90건" label="트러블슈팅 기록" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Figure
            src="/images/gotgan/service-main.png"
            alt="곳간 쇼핑몰 메인 화면"
            caption="쇼핑몰 메인"
            imgClassName="h-64 object-cover object-top"
          />
          <Figure
            src="/images/gotgan/service-store.png"
            alt="곳간 판매자 스토어 화면"
            caption="판매자 스토어: 입점한 가게마다 자기 스토어 운영"
            imgClassName="h-64 object-cover object-top"
          />
        </div>
        <div className="mt-6">
          <Expand summary="팀 역할 분담 보기">
            <RoleSplit
              roles={[
                {
                  role: '인프라, 결제, 정산, 관리자, 채팅',
                  detail:
                    '가이드 문서, Terraform 인프라, payment, settlement, admin, chat, Lambda 4개, QA와 부하테스트, 모니터링 화면',
                  mine: true,
                },
                {
                  role: '인증, 주문, CI/CD',
                  detail: 'Keycloak, gateway 인가, user, order(Saga), review, GitHub Actions, Argo CD',
                },
                {
                  role: '상품, 스토어, 관측성',
                  detail: 'product, store, Prometheus, Loki, Grafana, Zipkin, 공통 로깅',
                },
              ]}
            />
          </Expand>
        </div>
      </Section>

      <Section
        id="result"
        no="02"
        title="핵심 성과: 측정하고, 고치고, 다시 측정"
        subtitle="k6 시나리오 7개로 동시성 버그 4건을 찾아 고치고, 같은 시나리오로 다시 쟀습니다."
      >
        <BeforeAfter
          env="운영과 같은 EKS 경로, k6 시나리오 7개 | 1차 11/4~5 → 수정 → 2차 11/6~7"
          rows={[
            { item: '동시 주문 500 오류', before: '71 / 100', after: '0 / 100' },
            { item: '채팅 왕복 p95 (500 연결)', before: '1.95s', after: '87ms' },
            { item: 'DB 연결 (부하 중)', before: '상한 151 도달, 거부 1', after: '171 / 300, 거부 0' },
            { item: '30분 혼합 (동시 200명)', before: '5xx 76건', after: '5xx 0건' },
            { item: '인프라 비용 (개발 기간)', before: '24시간 월 약 72만 원', after: '매일 재생성 월 약 45만 원' },
          ]}
        />
        <div className="mt-6 max-w-3xl">
          <Bullets
            items={[
              <>
                <b>측정값으로 설정 결정</b>: 힙 상한 75% → 33%, DB 연결 상한 151 → 300, 구매 경로는 파드 2개 + 노드
                분산 + PDB
              </>,
              <>
                <b>장애 격리 확인</b>: 리뷰 서비스가 먼저 무너졌지만 오류는 리뷰와 문의에서만, 쇼핑은 계속됨
              </>,
            ]}
          />
        </div>
        <div className="mt-6">
          <Expand summary="1차 → 2차 전체 비교표와 남은 과제">
            <LoadTestTable />
            <div className="mt-4">
              <Bullets
                items={[
                  '부하 중 롤링 배포: 요청 40,758건 중 실패 0건 (팀 결과)',
                  '이후 HPA로 파드 2~4개, Cluster Autoscaler로 노드 2~3대',
                  '남은 과제: 노드 하나를 비우는(drain) 시험은 로그인 복구에 약 5분',
                ]}
              />
            </div>
          </Expand>
        </div>
      </Section>

      <Section id="features" no="03" title="구현 기능">
        <Features
          items={[
            {
              title: 'AWS 인프라를 코드로',
              lines: [
                'Terraform으로 VPC, EKS, SNS/SQS, Lambda 구성',
                '클러스터를 매일 08시 생성, 22시 삭제 (GitOps 배포)',
                'IRSA로 파드별 최소 권한',
              ],
            },
            {
              title: '결제와 정산',
              lines: [
                '포트원 V2: 금액 3중 대조, 웹훅 서명 검증',
                '정산 이벤트는 아웃박스 + eventId 멱등 처리',
                'SQS 순서 미보장 → 발생 시각 비교로 옛 이벤트 무시',
              ],
            },
            {
              title: '관리자와 실시간',
              lines: [
                '관리자 = 여러 서비스 API를 모으는 조합 계층',
                '서킷 브레이커로 실패한 영역만 "이용 불가" 표시',
                '알림은 SSE, 채팅은 STOMP + Redis Pub/Sub',
              ],
            },
            {
              title: '부하테스트와 모니터링 화면',
              lines: [
                '버튼 하나로 클러스터 안에 k6 Job 생성, 실행 중 사용자 수 조절',
                '5개 탭 실시간 모니터링, 호출을 누르면 구간별 트레이스',
                '에러율 급등 시 그래프 배경을 빨갛게',
              ],
            },
          ]}
        />
        <Figure
          src="/images/gotgan/system-loadtest.jpg"
          alt="시스템 상태 화면 부하테스트 실행 중"
          caption="관리자 시스템 상태 화면: 부하테스트 실행 중 (위: 부하 생성기, 아래: 실제 트래픽 모니터링)"
          className="mt-6"
        />
        <div className="mt-6">
          <Expand summary="모니터링 화면 더 보기와 만들며 결정한 것">
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure
                src="/images/gotgan/monitor-calls.jpg"
                alt="실시간 모니터링 호출 탭과 서비스 필터"
                caption="호출 탭: 서비스 필터, 상태 확인 요청은 서버에서 제외"
              />
              <Figure
                src="/images/gotgan/monitor-services.jpg"
                alt="실시간 모니터링 서비스별 탭"
                caption="서비스별 탭: 초당 요청, 평균 응답, 에러율, DB 연결"
              />
              <Figure
                src="/images/gotgan/monitor-trace.jpg"
                alt="호출 목록에서 연 트레이스"
                caption="트레이스: gateway에서 product까지 구간별 소요 시간"
              />
              <Figure
                src="/images/gotgan/admin-dashboard.jpg"
                alt="관리자 운영 대시보드"
                caption="관리자 운영 대시보드 (조합 계층)"
              />
            </div>
            <div className="mt-4">
              <Bullets
                items={[
                  'k6 사용자 수 조절 API는 인증이 없음 → 파드 IP로만 부르고 NetworkPolicy로 제한',
                  '에러율은 5xx만 셈 (4xx는 업무상 정상 응답)',
                  '장애와 복구가 늦게 보이지 않도록 지표 수집 간격 15초 → 5초',
                  '화면 배치와 장애 시연 영역은 박지연 님, API와 부하테스트와 모니터링은 직접 구현',
                ]}
              />
            </div>
          </Expand>
        </div>
      </Section>

      <Section
        id="architecture"
        no="04"
        title="전체 구성"
        subtitle="요청 한 건이 지나가는 길입니다. 도메인, 인증서, 고정 IP는 상시 유지하고 클러스터만 매일 다시 만들었습니다."
      >
        <ArchDiagram />
        <div className="mt-6">
          <Expand summary="AWS 전체 구성도와 네트워크 구성도">
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure
                src="/images/gotgan/aws-architecture.svg"
                alt="곳간 AWS 전체 구성도"
                caption="AWS 전체 구성도 (클릭하면 원본)"
                imgClassName="h-72 object-cover object-top bg-white"
              />
              <Figure
                src="/images/gotgan/infra-network.svg"
                alt="곳간 네트워크 구성도"
                caption="네트워크 구성: VPC, 서브넷, NAT, NLB (클릭하면 원본)"
                imgClassName="h-72 object-cover object-top bg-white"
              />
            </div>
          </Expand>
        </div>
      </Section>

      <Section id="troubleshooting" no="05" title="트러블슈팅">
        <div className="space-y-8">
          <TroubleCard
            no={1}
            title='결제 취소 응답이 끊기면 "환불됐는데 결제 완료"로 남는다'
            problem={
              <>
                포트원은 취소를 처리했는데 응답이 3초 안에 오지 않음
                <Sub items={['payment는 502, DB는 결제 완료 그대로', '재시도하면 "이미 취소됨"으로 거절 → 502 반복']} />
              </>
            }
            cause={
              <Sub
                flush
                items={['포트원 취소 API에 멱등 키가 없음', '"외부 성공 → 내 DB 기록" 순서라 그 사이에 끊기면 기록 없는 취소']}
              />
            }
            options={[
              { name: '그대로 재시도', note: '이미 취소된 건이라 거절만 반복' },
              { name: '멱등 키로 중복 방지', note: '포트원 취소 API가 지원하지 않음' },
              { name: '선기록 후 호출, 모르면 조회로 대조', note: '외부 결과를 몰라도 내 기록으로 복구 가능', chosen: true },
            ]}
            solution={
              <>
                <b>선기록(PENDING) → 포트원 호출 → 확정</b>
                <Sub items={['결과를 모르면 포트원 조회로 취소 내역과 대조', '끝까지 모르면 409, 복구 스케줄러가 1분 주기로 마무리']} />
              </>
            }
            result={<>응답 끊김과 DB 기록 실패를 넣은 테스트에서 정상 처리, 포트원 취소 호출은 1번만</>}
            next={<>기준으로 남김: 외부 결제 API는 멱등 키부터 확인하고, 없으면 부르기 전에 기록</>}
          />

          <TroubleCard
            no={2}
            title="MSA에서는 서비스 수 × 풀 크기가 곧 DB 연결 수"
            problem={
              <Sub flush items={['트래픽이 거의 없어도 MySQL 연결 104 / 151', '부하 중 상한 151 도달, 새 연결 1건 거부']} />
            }
            cause={
              <Sub
                flush
                items={['서비스 풀 합계 110 + 설정이 없던 Keycloak 기본 풀 100', 'DB를 서비스별로 나눴어도 인스턴스는 하나라 한도를 함께 씀']}
              />
            }
            options={[
              { name: '상한만 올리기', note: '파드를 늘리면 다시 고갈, 근거 없는 숫자' },
              { name: '연결 수를 계산하는 규칙 정하기', note: '파드 수가 바뀌어도 같은 식으로 다시 산정', chosen: true },
            ]}
            solution={
              <>
                <b>상한 = Σ(풀 × 레플리카) + Keycloak + 여유 20</b>
                <Sub items={['Keycloak 풀 30으로 제한, 상한 250 → 이중화 뒤 300']} />
              </>
            }
            result={<>부하 중 최대 171 / 300, 거부 0</>}
            next={<>단일로 둔 MySQL, Redis, Keycloak, NAT를 운영 기준으로 이중화</>}
          />
        </div>
      </Section>

      <Section
        id="collab"
        no="06"
        title="문서, AI, 협업"
        subtitle="기준은 문서로 먼저 정하고, AI와 함께 구현한 결과는 테스트와 리뷰로 검증했습니다."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-md border border-slate-200 p-5">
            <p className="font-bold text-ink">문서와 목업</p>
            <Sub
              items={[
                '가이드라인(왜), 스펙(무엇을), 컨벤션(어떻게) 3종',
                '첫 작성 뒤 98번 갱신, 팀원도 직접 수정',
                '목업 56개 화면을 만들어 API로 하나씩 교체',
              ]}
            />
          </div>
          <div className="rounded-md border border-slate-200 p-5">
            <p className="font-bold text-ink">AI와 함께 구현, 리뷰</p>
            <Sub
              items={[
                '첫날부터 AI 작업 규칙(CLAUDE.md) 배치',
                '하네스 기반 AI 코드리뷰로 지적 79건, 24건 즉시 수정',
                '테스트, 품질 게이트, 팀원 리뷰를 통과해야 반영',
              ]}
            />
          </div>
          <div className="rounded-md border border-slate-200 p-5">
            <p className="font-bold text-ink">QA와 기록</p>
            <Sub
              items={[
                '실계정, 테스트 결제로 전체 QA, 발견 74건 처리',
                'API 연동 133건 전수 대조',
                '트러블슈팅 90건을 증상 → 원인 → 해결 → 검증으로',
              ]}
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
          <a
            href="https://gotganguide.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            가이드 문서 사이트 ↗
          </a>
          <a
            href="https://mockup-page-sable.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            목업 페이지 ↗
          </a>
        </div>
        <div className="mt-6">
          <Expand summary="문서 사이트와 목업 화면 보기">
            <div className="grid gap-4 sm:grid-cols-3">
              <Figure
                src="/images/gotgan/guide-home.png"
                alt="가이드 문서 사이트 홈"
                caption="가이드 문서 사이트 홈"
                imgClassName="h-48 object-cover object-top"
              />
              <Figure
                src="/images/gotgan/guide-guideline.png"
                alt="가이드라인 문서"
                caption="가이드라인: 질문별 결론 요약"
                imgClassName="h-48 object-cover object-top"
              />
              <Figure
                src="/images/gotgan/mockup-admin.png"
                alt="목업 관리자 대시보드"
                caption="목업: 관리자 운영 대시보드"
                imgClassName="h-48 object-cover object-top"
              />
            </div>
          </Expand>
        </div>
      </Section>

      <Section id="retrospect" no="07" title="회고와 배운 점">
        <blockquote className="mb-8 border-l-4 border-accent pl-5 text-xl font-bold leading-snug text-ink sm:text-2xl">
          설계에 공들인 만큼 단단해졌고, 유연하게 바꾸는 힘도 그만큼 중요했던 6주
        </blockquote>
        <Retrospect
          gains={[
            <>
              <b>클라우드 인프라를 코드로</b>: Terraform으로 만들고 매일 재생성하며 아키텍처 기본기를 다짐
            </>,
            <>
              <b>분산 환경의 정합성</b>: 결과를 모르는 외부 호출은 먼저 기록하고 대조
            </>,
            <>
              <b>측정 기반 판단</b>: 재측정이 아니라고 하면 판단을 버림
            </>,
            <>
              <b>AI를 쓰는 방식</b>: 기준을 문서로 정해 맡기고, 결과는 확인한 뒤 반영
            </>,
          ]}
          questions={[
            <>에이전트 기반 자동화와 품질 게이트처럼, LLM을 활용한 아키텍처 직접 설계</>,
            <>"AI 없이도 이만큼 해낼 수 있는가"에 답할 수 있도록 기본기 다지기</>,
            <>이번에 뺀 저장 데이터 암호화와 CDC 적용</>,
          ]}
          closing={
            <>
              팀원들이 개선점을 먼저 제안해 준 덕분에, 나눠 맡은 결과물이 아니라 각자의 색이 담긴
              결과물을 함께 만들었습니다.
            </>
          }
        />
      </Section>
    </>
  )
}
