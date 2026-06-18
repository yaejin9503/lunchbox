# Lunchbox v0 Prompt Kit

> v0.dev에서 화면 목업을 만들 때 사용할 prompt 모음
> 사용법: 매 화면마다 **§1 공통 스타일 브리프 + §2~7 해당 화면 prompt**를 합쳐서 v0에 붙여넣기

---

## §1. 공통 스타일 브리프 (모든 prompt에 prefix)

```
You are designing screens for "Lunchbox" — a PWA for corporate cafeteria management.
Three user roles: employees (사용자), caterers (급식업체), client companies (계약회사).

Design constraints:
- Mobile-first PWA (max-width ~480px primary, but responsive up to desktop).
- Language: Korean UI text.
- Library: React + TypeScript + Tailwind CSS v4 + shadcn/ui components.
- Primary color: orange-500 (#f97316). Background: zinc-50. Surface: white with rounded-2xl, soft shadow.
- Typography: Geist Sans. Headings semibold, body regular.
- Iconography: lucide-react.
- Tone: warm, friendly, but professional. Use food-related emojis sparingly in empty/success states (🥗 🍱 ✨).
- All cards have rounded-2xl, border border-zinc-200, p-4 or p-5.
- Use shadcn Button, Card, Tabs, Badge, Avatar, Skeleton.

Component API constraints (our project uses Base UI under shadcn — NOT Radix):
- DO NOT use Radix-style `asChild` on Button / PopoverTrigger / TabsTrigger / etc. Use `render={<X/>}` prop instead.
- When Button is rendered as a non-<button> element (e.g. <Link>, <a>), also pass `nativeButton={false}`.
- Select's `onValueChange` may pass `null` — handle it.
- Calendar (react-day-picker latest) does NOT have `initialFocus` prop. Omit it.
```

### §1.1 v0 → Base UI 변환 체크리스트 (붙여넣은 코드 빌드 깨질 때 빠른 진단)

| v0 출력 (Radix 스타일)                                          | 우리 프로젝트 (Base UI) 변환                                             |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `<Button asChild><Link href="...">...</Link></Button>`          | `<Button render={<Link href="..." />} nativeButton={false}>...</Button>` |
| `<PopoverTrigger asChild><Button>...</Button></PopoverTrigger>` | `<PopoverTrigger render={<Button.../>}>...</PopoverTrigger>`             |
| `<TabsTrigger asChild>...`                                      | `<TabsTrigger render={<X/>}>`                                            |
| `<Select onValueChange={fn}>`                                   | `<Select onValueChange={(v) => v && fn(v)}>` (null 가드)                 |
| `<Calendar ... initialFocus />`                                 | `initialFocus` prop 제거                                                 |
| `<Button variant="..." asChild>` (children에 `<a>`)             | `<Button render={<a/>} nativeButton={false}>`                            |

> 사이트맵에 새 v0 화면 추가 시 1회만 grep으로 `asChild` 찾아서 위 표대로 치환하면 끝.

---

## §2. [사용자] 홈 화면 (최우선)

```
Build a mobile-first home screen for a logged-in employee user.

Layout (top to bottom):
1. Top bar: app logo "🥪 Lunchbox" left, bell icon (unread count badge) and avatar right.
2. Greeting: "안녕하세요, 김예진님 👋" + small "오늘은 6월 5일 금요일".
3. Three highlight cards stacked (priority section):
   a. "오늘의 식단" card — meal photo thumbnail, 중식/석식 토ggle pills, 3 menu items, "자세히" link.
   b. "참여 중인 투표" card — vote title, "마감 3시간 전" badge in red, two preview options with progress bars, "투표하기" button.
   c. "오늘 점심 만족도" card — 5 large star icons (선택 가능), "평가하기" CTA. If already rated, show user's stars + "평가 완료".
4. "게시판 최신글" section — title + "더보기" link, list of 3 post rows (avatar, title, comment count).
5. Bottom tab bar (sticky): 홈 / 식단 / 게시판 / 알림 / MY (icons + labels, active item in orange-500).

Make the投票 card visually most prominent (slight orange tint, larger CTA).
Include skeleton loading state in a separate variant.
```

---

## §3. [사용자] 주간 식단 화면

```
Build a weekly meal calendar screen for the employee.

Layout:
1. Top bar with back arrow + title "이번 주 식단" + 좌우 화살표 for previous/next week.
2. 중식 / 석식 toggle (segmented control, orange-active).
3. Week strip (월~금 5 columns) with date numbers, today highlighted with orange dot.
4. Selected day's meal card (large):
   - Date title "6월 5일 금요일 · 중식"
   - 큰 사진 (aspect 4:3, rounded)
   - 메뉴 리스트 (5~6개 items with small icons)
   - 알레르기 정보 chips (계란, 우유, etc.)
   - 액션 행: "만족도 평가" 버튼 + "좋아요" 아이콘 (count)
5. 하단: "이 식단에 댓글 (3)" section preview.

Empty state variant: 식단이 등록되지 않았어요 with 🥗 icon.
```

---

## §4. [사용자] 투표 참여 화면

```
Build a meal vote participation screen.

Layout:
1. Top bar: back arrow + "다음 주 메뉴 투표".
2. Header card: vote question "다음 주 화요일 중식, 어떤 게 좋아요?" + "마감까지 5시간 32분" countdown badge.
3. Options list (4 cards stacked):
   - Each: 음식 사진 (square, 80px), 메뉴 이름, 부가 설명, radio-style selection.
   - Selected option: orange border + orange checkmark.
4. After selecting, show realtime preview: "현재 투표 현황" bar list with %.
5. Sticky bottom: "투표 제출하기" full-width button (disabled until selection).

After submission state: success animation + "투표 완료!" + 결과 그래프 + "변경하기" link (마감 전까지).
Show closed state variant: 결과 공개 모드 + 1위 옵션 강조.
```

---

## §5. [급식업체] 홈 (운영자 대시보드)

```
Build a home/dashboard screen for a cafeteria operator (caterer role).

Theme: "오늘 무엇을 해야 하는가" — an operations hub, not a passive stat board.
Layout (desktop primary, responsive down to mobile):

1. Top bar:
   - Left: business name "○○푸드" + small role badge "급식업체".
   - Center: today's date "2026년 6월 5일 (금)" + 운영 계약사 수 "계약 12곳".
   - Right: notifications bell with unread count, avatar.

2. Hero greeting strip: "안녕하세요, 운영자님 👋  오늘 운영 현황입니다".

3. 오늘의 운영 카드 4단 (KPI row):
   a. "오늘 식단 등록" — 중식 ✅ 등록 완료 / 석식 ❌ 미등록. 미등록 항목은 빨간 텍스트.
   b. "어제 잔반량" — 14.2kg (12.4%) + 전주 평균 대비 ↓2.1%p 트렌드.
   c. "진행 중 투표" — 2건. 가장 가까운 마감 "다음 주 메뉴 투표 - 3시간 후 마감" 표시.
   d. "이번 주 평균 만족도" — ⭐ 4.2 + 작은 sparkline (지난 7일 추이).

   Each card: rounded-2xl border bg-white, 큰 숫자 + 작은 캡션 + 색상 인디케이터.

4. 할 일 액션 영역 (조건부, 우선순위 sort):
   - 🚨 "오늘 석식 식단 미등록" — 빨간 배경 카드 + "지금 등록" CTA.
   - ⚠️ "어제 잔반 미입력 (3건)" — 노란 배경 카드 + "입력하기" CTA.
   - ⏰ "투표 마감 1시간 전 - 결과 확인" — 주황 배경 카드 + "결과 보기" CTA.
   각 카드 좌측 색띠 + 아이콘 + 한 줄 설명 + 우측 액션 버튼.

5. 우측 사이드 패널 (2-column 레이아웃, desktop):
   - "최근 활동" 피드 (시간 역순):
     - 💬 "○○회사 김민수님: 오늘 닭볶음탕 맛있어요! ⭐4.5"
     - ⚠️ "ABC회사 어제 잔반 15.8% (임계치 초과)"
     - 🤝 "신규 계약: △△테크 (직원 42명)"
   - 각 항목: 아이콘 + 본문 + relative time ("3분 전").
   - "전체 보기" 링크 하단.

6. 좌측 메인 영역 하단: "이번 주 식단 미리보기" 미니 캘린더 (주간 5일 × 2끼니, 등록/미등록만 표시).

7. 좌측 사이드바 (icon nav): 홈 / 식단관리 / 투표 / 잔반 / 만족도 / 계약사 / MY.

Include skeleton loading states for KPI cards.
Mobile responsive: 카드 4단 → 2×2 grid, 우측 활동 피드 → 메인 아래로 stack.
Color cues: green for 완료/positive, red for 미등록/critical, amber for warning, orange-500 primary CTA.
```

---

## §6. [급식업체] 식단 관리 - 주간 캘린더

```
Build a desktop-first (responsive) meal management calendar for a cafeteria operator.

Layout:
1. Top bar: business name + role badge "급식업체" + week navigation.
2. View toggle: 주간 / 월간 / 리스트.
3. Calendar grid: 7 columns (월~일) × 2 rows (중식 / 석식).
   - Each cell: 날짜 / meal name preview / mini photo / "수정" hover button.
   - Empty cell: "+ 등록" dashed border placeholder.
   - Cell footer: 투표 진행 중이면 🗳️ icon, 잔반 입력됨이면 ♻️ icon.
4. 우측 사이드 패널: 선택된 cell의 상세 (메뉴 항목, 대상 계약사 chips, 사진 업로드 영역, "복제" 액션).
5. 상단 우측 액션: "이번 주 식단 PDF 다운로드", "투표 생성하기".

Include a "drag to copy meal to next day" affordance hint.
Mobile responsive: calendar collapses to vertical day list.
```

---

## §7. [급식업체] 잔반 입력 화면

```
Build a waste logging screen for the cafeteria operator.

Layout (mobile-first):
1. Top bar: "잔반 입력" title.
2. Filter row: 날짜 picker (오늘 기본), 끼니 토글 (중식/석식), 계약사 dropdown.
3. Context card: today's 식단 미리보기 (작은 사진 + 메뉴) + "제공량 50kg" badge.
4. Input form:
   - "잔반량 (kg)" large numeric input with kg suffix.
   - 자동 계산 display: "→ 약 8% 잔반율" big colored text (8% 미만 green, 8~15% yellow, >15% red).
   - 메모 (선택) textarea.
5. Sticky bottom: "저장" button.

Empty state: 식단이 없으면 "먼저 식단을 등록해 주세요" + CTA.
Warning modal example: 잔반 > 제공량 시 "정말 맞는 값이에요?" confirm dialog.
```

---

## §8. [계약회사] 대시보드

```
Build an analytics dashboard for a client company manager.

Layout (responsive, desktop primary):
1. Top bar: 회사 이름 + 기간 필터 (이번 주 / 이번 달 / 사용자 정의).
2. KPI cards row (4 cards):
   - 평균 만족도 ⭐ 4.2 (+0.3 vs 지난 달)
   - 평균 잔반율 ♻️ 12.4% (-2.1%p)
   - 투표 참여율 🗳️ 68%
   - 활동 직원 수 👥 142명
3. Charts grid (2 columns):
   - 만족도 추이 (line chart, 지난 4주)
   - 잔반량 추이 (bar chart + 업체 평균 비교 line)
4. "최근 직원 코멘트" section: 익명 코멘트 list (5개), 별점 함께 표시.
5. 액션 영역: "리포트 CSV 내보내기" 버튼 + "직원 초대 코드 발급" 버튼.

Empty state: 가입 직원 0명일 때 "직원을 초대해 데이터를 모아보세요" + invite CTA.
Use recharts library for charts.
```

---

##

```
Build a signup flow with invite code (2 steps).

Step 1 — Invite code:
- Full-screen centered card.
- App logo "🥪 Lunchbox" + 환영 문구.
- 6-digit segmented code input (예: ABC123, monospace, 큰 글자).
- "코드 확인" button.
- 아래: "초대 코드가 없으세요? 회사 관리자에게 문의하세요" 보조 텍스트.
- Error state: 만료/사용된 코드 — 빨간 텍스트 + 재입력 안내.

Step 2 — Account form (after code validated):
- 상단에 "✅ ○○회사 직원으로 가입합니다" 배지 (코드에서 회사명 자동 표시).
- 이메일 / 비밀번호 (8자+) / 비밀번호 확인 / 이름 입력.
- 약관 동의 체크박스 2개 (필수/선택).
- "가입하기" full-width button.
- 하단: "이미 계정이 있나요? 로그인" 링크.

After signup: 이메일 인증 안내 화면 — "메일함을 확인해 주세요" + 재전송 버튼.
```

---

## §10. v0 사용 팁

1. **한 화면씩 따로 prompt** — 한 번에 여러 화면 요청하면 품질 떨어짐.
2. **첫 결과는 70%만 받아도 OK** — "Make the vote card visually more prominent" 같은 follow-up으로 다듬기.
3. **반응형 명시** — "Mobile primary, responsive up to 1024px" 명시 안 하면 데스크탑 위주로 나옴.
4. **shadcn/ui 컴포넌트 명시** — Button, Card, Tabs, Skeleton 등 이름 직접 호출하면 일관성↑.
5. **빈/로딩/에러 상태 같이 요청** — "Include empty state variant" 한 줄로 변형 동시 생성.
6. **저장 후 코드 받는 법**: v0에서 코드 → `pnpm dlx shadcn@latest add <component>` 또는 직접 복사.

---

## §11. shadcn/ui 셋업 (v0 코드 받기 전 1회만)

```bash
cd /c/workspace/lunchbox
pnpm dlx shadcn@latest init
# → Tailwind v4 감지, Style: Default, Color: Zinc, CSS variables: Yes 선택
```

이후 v0 결과물의 `import { Button } from "@/components/ui/button"` 같은 import가 그대로 동작.

---

## 우선순위

1. **§2 사용자 홈** (제일 먼저 — 앱 첫인상)
2. **§4 투표 참여** (핵심 인터랙션)
3. **§5 급식업체 홈** (운영자 첫인상 — "오늘 무엇을 해야 하는가")
4. **§8 계약회사 대시보드** (B2B 가치 검증)
5. **§6 식단 관리** (급식업체 메인 작업 화면)
6. **§3 주간 식단 + §7 잔반 입력 + §9 가입**
