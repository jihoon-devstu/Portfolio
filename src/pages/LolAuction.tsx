import ProjectHeader from '../components/ProjectHeader'
import TroubleCard from '../components/TroubleCard'
import {
  BeforeAfter,
  Bullets,
  CodeBlock,
  Expand,
  Features,
  Figure,
  Overview,
  Retrospect,
  Section,
  SectionNav,
  StatCard,
  Sub,
  WhyTech,
} from '../components/ui'

/** 읽기/쓰기 경로 분리 다이어그램 */
function FlowDiagram() {
  const box = 'rounded-md border px-5 py-4 text-center text-base font-semibold leading-snug'
  const arrow = <div className="text-center text-xl text-slate-300">↓</div>
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-5 sm:p-6">
      <div className="mx-auto max-w-2xl space-y-2">
        <div className={`${box} border-slate-300 bg-white`}>
          팀장 입찰 요청
          <div className="mt-1 text-sm font-normal text-slate-500">
            POST /api/bid + Firebase ID 토큰, 브라우저는 DB에 직접 쓰지 않음
          </div>
        </div>
        {arrow}
        <div className={`${box} border-slate-300 bg-white`}>
          Vercel 함수 (서울 리전)
          <div className="mt-1 text-sm font-normal text-slate-500">
            도착 시각 기록 → 토큰 검증 → 역할과 모드 확인
          </div>
        </div>
        {arrow}
        <div className={`${box} border-accent-line bg-accent-soft text-accent-deep`}>
          Firestore 트랜잭션 + 불변 조건 검사
          <div className="mt-1 text-sm font-normal text-accent">
            경매 상태 한 문서를 읽고 → 순수 함수 엔진으로 검증 → 저장 직전 불변 조건 확인 → 저장
          </div>
        </div>
        {arrow}
        <div className={`${box} border-slate-300 bg-white`}>
          모든 화면에 실시간 반영
          <div className="mt-1 text-sm font-normal text-slate-500">
            Firestore onSnapshot 구독, 로그인 없이 관전 가능
          </div>
        </div>
        <div className="pt-3">
          <div className={`${box} border-dashed border-slate-400 bg-white text-slate-700`}>
            마감 처리(/api/settle)는 마감 + 1.5초 뒤, version 비교로 한 번만
            <div className="mt-1 text-sm font-normal text-slate-500">
              관리자 화면이 호출하고 팀장 화면이 1초 늦게 백업 호출
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LolAuction() {
  return (
    <>
      <ProjectHeader
        name="롤 멸망전 경매 내전"
        tagline="Side Project | 실사용자 대상 실시간 포인트 경매 사이트"
        description={
          <>
            친목 모임의 게임 대회 팀을 실시간 포인트 경매로 꾸리는 웹사이트입니다. 요구사항 명세부터
            배포, 운영까지 혼자 맡았고, <b>구현은 Claude Code와 협업</b>했습니다. 실제 사용자가 돈(포인트)을
            걸고 경쟁하는 만큼 <b>경합 상황에서도 데이터가 깨지지 않는 것</b>을 최우선으로 두었습니다.
          </>
        }
        meta={[
          {
            label: '기간',
            value: (
              <>
                2026.11.18 – 11.20 (3일)
                <span className="block text-sm text-slate-500">이후 11.30까지 운영하며 개선</span>
              </>
            ),
          },
          { label: '인원', value: '1명 (AI 협업)' },
          { label: '담당', value: '명세, 설계, 검증, 배포, 운영' },
          { label: '사용', value: '참가자 20명 실제 경매 진행' },
        ]}
        stacks={[
          'TypeScript',
          'React 19 + Vite',
          'Firebase Auth',
          'Cloud Firestore',
          'Vercel Serverless (Node 22)',
          'Vercel Cron',
          'jose (JWT 검증)',
          'Vitest',
          'GitHub Actions',
          'Claude Code',
        ]}
      />

      <SectionNav
        items={[
          { id: 'overview', label: '개요' },
          { id: 'result', label: '핵심 성과' },
          { id: 'features', label: '구현 기능' },
          { id: 'architecture', label: '구조' },
          { id: 'troubleshooting', label: '트러블슈팅' },
          { id: 'retrospect', label: '회고' },
        ]}
      />

      <Section id="overview" no="01" title="개요">
        <Overview
          background={
            <>
              친목 모임의 게임 대회 팀을 실시간 포인트 경매로 꾸리는 사이트
              <Sub items={['실제 사용자가 포인트를 걸고 경쟁하므로 경합에서도 데이터가 깨지지 않는 것이 최우선']} />
            </>
          }
          flow={['명단 등록', '팀장 4명 실시간 입찰', '낙찰, 자금 차감', '결과, 대진표', '방송 송출']}
          role={
            <>
              <b>1인 개발</b> | 요구사항 명세(R1~R26), 설계, 검증, 배포, 운영 / 구현은 Claude Code와 협업
            </>
          }
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Figure
            src="/images/lolauction/auction-live.jpg"
            alt="실시간 경매 팀장 화면"
            caption="실시간 경매: 타이머, 현재 최고가, 입찰 패널, 입찰 기록 (닉네임은 가상 이름)"
            imgClassName="h-72 object-cover object-top"
          />
          <Figure
            src="/images/lolauction/result.jpg"
            alt="경매 결과 화면"
            caption="경매 결과: 사용 금액 + 남은 금액 = 시작 자금"
            imgClassName="h-72 object-cover object-top"
          />
        </div>
      </Section>

      <Section id="result" no="02" title="핵심 성과">
        <BeforeAfter
          env="실서버에서 브라우저 탭 5개(관리자 1 + 팀장 4), 서버 시계 ±1ms로 맞춰 정해진 순간에 입찰 발사"
          rows={[
            { item: '마감 직전 입찰', before: '1~2초 전 입찰이 가끔 누락', after: '0.15초 전 도착분까지 전부 반영' },
            { item: '함수 응답 시간', before: '약 1초', after: '약 0.15초 (서울 리전)' },
          ]}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard value="20명" label="실제 경매 참가자, 데이터 오류 없이 진행" />
          <StatCard value="20 / 20" label="0.05초 간격 연타 입찰 반영" />
          <StatCard value="0건" label="자금 합계 불일치, 선수 중복" />
        </div>
        <div className="mt-6">
          <Expand summary="부하테스트 시나리오별 결과">
            <Bullets
              items={[
                '같은 금액 동시 입찰(9ms 차이): 하나만 성공, 나머지는 사유와 함께 거절',
                '4팀 동시 20건 폭주: 4건 성공, 16건은 그 시점 최고가 기준으로 거절, 자금 변화 없음',
                '마감 0.3초 뒤 입찰: 거절되고 직전 최고가 팀에 낙찰',
                '권한: 팀장의 관리자 조작, 관리자의 직접 입찰, 브라우저의 DB 직접 쓰기 모두 거절',
                '실제 경매 데이터는 건드리지 않도록 도구가 모의 경매 id만 허용, 테스트 후 기록 삭제',
              ]}
            />
          </Expand>
        </div>
      </Section>

      <Section id="features" no="03" title="구현 기능">
        <Features
          items={[
            {
              title: '서버 트랜잭션 입찰',
              lines: ['브라우저는 DB에 쓰지 않고 Vercel 함수로만 입찰', 'Firestore 트랜잭션 + 저장 직전 불변 조건 검사'],
            },
            {
              title: '공정한 마감 처리',
              lines: ['입찰 판정은 요청 도착 시각 기준, 5초 미만 입찰 시 연장', '마감 처리는 마감 + 1.5초 뒤, version 비교로 한 번만'],
            },
            {
              title: '관전과 방송 송출',
              lines: ['로그인 없이 onSnapshot 구독으로 실시간 관전', '1600×900 고정 캔버스 송출 화면'],
            },
            {
              title: '관리자 콘솔',
              lines: ['명단 편집, 순서 섞기, 일시정지, 되돌리기, 대리 입찰', '경매 후 대진표: 결과 입력 시 다음 경기 자동 확정'],
            },
          ]}
        />
        <div className="mt-6">
          <Expand summary="송출 화면, 관리자 콘솔, 대진표 보기">
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure src="/images/lolauction/broadcast.jpg" alt="방송 송출 화면" caption="송출 화면" />
              <Figure src="/images/lolauction/admin.jpg" alt="관리자 콘솔" caption="관리자 콘솔" />
              <Figure src="/images/lolauction/bracket.jpg" alt="대진표 화면" caption="대진표" />
            </div>
          </Expand>
        </div>
      </Section>

      <Section
        id="architecture"
        no="04"
        title="구조: 읽기는 실시간 구독, 쓰기는 서버 트랜잭션"
        subtitle="서버리스 함수는 연결을 유지할 수 없어, 실시간 전달은 Firestore 구독에 맡기고 함수는 짧은 쓰기만 처리합니다."
      >
        <FlowDiagram />
        <div className="mt-6 max-w-3xl">
          <h3 className="mb-3 font-bold text-ink">저장 직전 불변 조건 (하나라도 어긋나면 저장하지 않음)</h3>
          <Bullets
            items={[
              '자금은 정수이고 음수 불가, 팀 인원은 상한 이하',
              '한 선수가 두 팀에 배치되지 않음, 팀장은 경매 대상에서 제외',
              <>
                <b>시작 자금 − 남은 자금 = 낙찰가 합계</b> (돈이 새거나 생기지 않음)
              </>,
              '현재 최고 입찰이 잔액 보호 한도(남은 빈자리 × 최소 단위) 안에 있음',
            ]}
          />
        </div>
        <div className="mt-6">
          <Expand summary="불변 조건 코드와 기술 선택 이유">
            <CodeBlock
              title="shared/engine.ts: 저장 직전 불변 조건 검사 (일부)"
              code={`for (const t of teams) {
  if (!Number.isInteger(t.funds) || t.funds < 0) bad(\`\${t.name} 자금이 음수\`);
  if (t.roster.length > s.settings.rosterSize) bad(\`\${t.name} 인원 초과\`);
  let spent = 0;
  for (const r of t.roster) {
    if (seen.has(r.playerId)) bad('한 선수가 두 팀에 배치됨');
    seen.add(r.playerId);
    spent += r.price;
  }
  // 시작 자금 − 남은 자금 = 낙찰가 합계 (돈이 새거나 생기지 않음)
  if (s.settings.startFunds[t.id] - t.funds !== spent) bad(\`\${t.name} 자금 합계 불일치\`);
}`}
            />
            <div className="mt-4">
            <WhyTech
              items={[
                {
                  tech: 'Firestore 트랜잭션',
                  why: <>경매 상태를 한 문서에 담아, 입찰 하나를 트랜잭션 한 번으로 처리</>,
                  learned: (
                    <>
                      읽은 문서가 바뀌면 재시도하며 조건을 다시 검사, 경합이 심할 땐 최대 12회 재시도 후 사유와 함께
                      거절
                    </>
                  ),
                },
                {
                  tech: '순수 함수 엔진',
                  why: <>같은 경매 규칙을 서버와 로컬 데모 모드가 함께 사용</>,
                  learned: <>서버 없이 규칙을 단위 테스트(69개)로 검증, 요구가 바뀔 때마다 테스트부터 고침</>,
                },
                {
                  tech: 'Vercel 함수 + jose',
                  why: <>무료 요금제 안에서 서버 검증이 필요한 쓰기만 처리</>,
                  learned: (
                    <>
                      배포 환경 제약(교차 폴더 TS, ESM 로딩)을 직접 겪음{' '}
                      <a href="#troubleshooting" className="font-semibold text-accent hover:underline">
                        → 트러블슈팅 02
                      </a>
                    </>
                  ),
                },
              ]}
            />
            </div>
          </Expand>
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-slate-700">
          Fantry에서는 Redis Lua Script로 원자성을 확보했다면, 이번에는 <b>DB 트랜잭션과 불변 조건 검사</b>로 같은
          문제를 풀었습니다. 같은 "실시간 경매"를 다른 도구로 다시 만들어 보며 원자성을 어디서 보장할지 비교할 수
          있었습니다.
        </p>
      </Section>

      <Section
        id="troubleshooting"
        no="05"
        title="트러블슈팅"
        subtitle="3일간 개발해 배포한 뒤, 운영하며 받은 사용자 피드백과 배포 환경에서 드러난 문제를 기록하고 해결했습니다."
      >
        <div className="space-y-8">
          <TroubleCard
            no={1}
            title="마감 1~2초 전에 보낸 입찰이 가끔 누락"
            problem={<>사용자 제보: "1~2초 남기고 입찰했는데 반영되지 않고 그대로 낙찰됐다"</>}
            cause={
              <Sub
                flush
                items={[
                  <>
                    마감 여부를 <b>트랜잭션 안에서 잰 시각</b>으로 판정: 토큰 검증과 계정 조회(0.2~0.5초, 경합 시
                    1.4초) 뒤라 마감 뒤로 판정됨
                  </>,
                  '관리자 화면이 마감 0초 정각에 마감 처리를 보내, 처리 중이던 입찰보다 먼저 끝나면 입찰이 거절됨',
                ]}
              />
            }
            solution={
              <>
                입찰 판정 시각 = <b>서버가 요청을 받은 시각</b>
                <Sub items={['마감 처리는 마감 + 1.5초 유예 뒤에만 실행 (그 사이 도착한 입찰이 먼저 반영)']} />
              </>
            }
            result={
              <>
                마감 0.15초 전 도착 입찰까지 전부 반영, 마감 뒤 입찰은 "시간이 끝났어요"로 거절, 다음 선수로 넘어간
                뒤 거절(stale) <b>0건</b>
              </>
            }
            next={<>요청이 서버에 도착하기 전에 마감되면 막을 수 없음 → 공지로 "여유 있게 입찰" 안내</>}
            detail={
              <>
                <CodeBlock
                  title="server/bid.ts: 판정 기준을 도착 시각으로"
                  code={`const receivedAt = Date.now();   // 핸들러 첫 줄: 인증·트랜잭션 시간을 판정에서 제외
// ... 토큰 검증, 역할 확인 ...
await tx(async (t) => {
  const now = receivedAt;           // 마감 판정과 5초 연장 모두 이 시각 기준
  // ...
});`}
                />
                <Bullets
                  items={[
                    '응답 시간 실측: 마감 1초 전 입찰 674ms, 0.3초 전 544ms, 4팀 동시 경합 최대 1,410ms',
                    '예전 코드였다면 이 처리 시간이 지난 시점으로 판정되어 모두 누락될 수 있었음',
                  ]}
                />
              </>
            }
          />

          <TroubleCard
            no={2}
            title="배포하자 서버 함수가 전부 실행 실패"
            problem={<>로컬에서는 동작하는데 Vercel에서 FUNCTION_INVOCATION_FAILED, 이어서 ERR_REQUIRE_ESM</>}
            cause={
              <Sub
                flush
                items={[
                  '함수가 공용 폴더(shared/)의 TS를 import했는데 Vercel이 교차 폴더 TS를 함수 패키지에 넣지 못함',
                  'firebase-admin/auth 내부 의존성이 ESM 전용 jose를 require',
                ]}
              />
            }
            solution={
              <>
                함수 소스를 server/로 옮겨 <b>esbuild로 함수별 한 파일로 미리 번들</b>
                <Sub items={['ID 토큰은 jose로 Google 공개키(JWKS)를 직접 검증', 'Node 22 지정, 함수 리전을 서울(icn1)로 고정']} />
              </>
            }
            result={
              <>
                함수 정상화, 리전 이전으로 요청당 응답 <b>약 1초 → 약 0.15초</b>
              </>
            }
          />

          <TroubleCard
            no={3}
            title="송출 화면 글자 맞춤이 흰 화면으로 멈춤"
            problem={<>긴 자기소개가 팀 패널을 가려 글자 자동 맞춤을 넣었더니 "Maximum update depth exceeded"</>}
            cause={<>맞춘 글자 크기를 React 상태로 저장 → 재렌더 → 다시 측정 → 다시 상태 변경이 반복</>}
            solution={
              <>
                측정 결과는 상태가 아닌 <b>DOM 스타일에 직접 지정</b>
                <Sub items={['선수가 바뀔 때와 칸 크기가 바뀔 때(ResizeObserver)만 다시 계산']} />
              </>
            }
            result={<>15px에서 최소 11px까지 줄이고, 그래도 넘치면 2단으로 나눠 겹침 없이 표시</>}
          />
        </div>
      </Section>

      <Section id="retrospect" no="06" title="회고와 배운 점">
        <Retrospect
          gains={[
            <>
              <b>실사용자 운영</b>: 참가자 20명의 실제 경매를 데이터 오류 없이 진행
            </>,
            <>
              <b>정합성을 다층으로 방어</b>: 트랜잭션, 불변 조건, 낙찰 시점 차감, 멱등 마감 처리
            </>,
            <>
              <b>측정으로 원인 확인</b>: "입찰이 씹힌다"는 제보를 ms 단위 실측으로 재현하고 수정
            </>,
            <>
              <b>AI 협업 방식</b>: 명세서와 불변 조건, 금지 사항을 먼저 정해 두고 구현을 맡긴 뒤 테스트로 확인
            </>,
          ]}
          questions={[
            <>블라인드(다음 순서 가림)는 화면만 가림 → 완전 비공개는 순서를 서버 전용 문서로 분리해야 함</>,
            <>경매 상태를 한 문서에 몰아 정합성은 쉬웠지만, 규모가 커지면 문서 하나에 쓰기가 몰림</>,
          ]}
        />
      </Section>
    </>
  )
}
