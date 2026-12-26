# 아크 레이든 — 기억되지 않는 이름

소설 『기억되지 않는 이름 : 아크 레이든 연대기』 1장~32장(PDF 852쪽까지)을 옮긴 2D 벨트스크롤 액션 RPG.

## 올리는 법

1. GitHub에 새 저장소를 만들고 이 폴더 **안의 내용 전부**를 저장소 맨 위에 올린다. (`index.html`과 `wrangler.jsonc`가 맨 위에 보여야 한다)
2. Cloudflare → Workers & Pages → Create → 저장소 연결. 빌드 명령은 비워 두고, 배포 명령은 기본값 `npx wrangler deploy` 그대로 둔다. 프로젝트 이름은 `ark-raiden`.
   - `Asset too large ... .git/objects/pack` 오류가 나면 `wrangler.jsonc`가 옛 버전이다. 이 묶음의 `wrangler.jsonc`로 바꾸면 된다.
3. GitHub 링크로도 하려면 저장소 Settings → Pages → Branch를 `main` / `(root)`로 고른다.

## 조작

| | 키보드 | 게임패드 |
|---|---|---|
| 이동 | 방향키 | 왼쪽 스틱 |
| 공격·말하기 | A, Z | X |
| 상단베기(누르고 있으면 강해짐) | S, X | Y |
| 회피 | D, C, Shift | B |
| 점프 | Space | A |
| 방어(맞는 순간 누르면 받아치기) | W, V | LB, LT |
| 보레아스 1식(22장부터) | 상단베기를 끝까지 모았다가 놓는다 | Y를 길게 |
| 신체 강화 | E, B | RB, RT |
| 회복약 | Q, R | Back |
| 퀘스트 창 | T, O | 메뉴에서 선택 |
| 메뉴 | Esc, M | Start |
| 전체 화면 | F | |

휴대폰은 세로로 들어도 항상 가로 화면으로 나온다.

## 폴더

- `assets/char` 인물 32×32(어린이 24×24), 무기는 `w_*.png` 별도 레이어
- `assets/mon` 마물. 쥐는 16×16, 중형 48×48, 대형 96×96 이상 칸에 2배 굵기 도트로 그렸다. 마족은 사람과 같은 32도트 몸에 날개를 달았다
- `assets/fx` 검격(64×64), 타격, 먼지, 그림자, 빛
- `assets/bg` 원경, 벽, 소품, 16×16 바닥 타일(`tiles.png`)
- `assets/ui` 창, 버튼, 체력바, 아이콘 16×16, 글꼴 이미지
- `assets/face` 대화 인물 일러스트(표정 7종). 필드와 같은 도트 격자에 맞춘 132×152 그림
- `js/quests.js` 퀘스트 목록·보상, 퀘스트 창, 자유 행동 구간
- `assets/music` 배경음악 17곡(mp3, 이 게임을 위해 새로 만든 곡). 같은 이름으로 바꿔 넣으면 곡이 바뀐다
- `js/resume.js` 실시간 저장(장면 중간에서 이어하기)
- `js/story1~6.js` 대사와 연출, `js/actors.js` 전투 수치, `js/stats.js` 능력치와 숙련도

## 글꼴

글자 이미지는 [Galmuri](https://github.com/quiple/galmuri)(SIL OFL 1.1)로 만들었다. `licenses/` 참고.
대사를 고쳐 새 글자를 쓰면 `assets/ui/font_*.png`에 그 글자가 있는지 확인해야 한다.

## 업데이트할 때

이번 판에서 `assets/face`의 `.webp` 파일은 `.png`로 바뀌었다. 저장소에 남은 옛 `.webp`는 지워도 된다.

폴더 안의 내용 전부를 다시 올린다. 글자 그림은 내용이 바뀌면 파일 이름도 바뀌므로 `js` 폴더와 `assets/ui` 폴더는 꼭 같이 올린다.
GitHub 웹 화면은 한 번에 100개까지만 올라가므로 폴더별로 나눠 올린다.
