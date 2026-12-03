# 내내톡 (내향인을 위한 내향인 톡) — 기획 검증용 프로토타입

기획서: [docs/PRD.md](docs/PRD.md)

## 실행

```bash
npm install
npm run dev
```

## 자주 바꾸는 곳

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 앱 이름 | `src/config/app.ts` |
| 색상·글자 크기 | `src/styles/tokens.css` |
| 기본 프로필 캐릭터 | `src/assets/character.svg` (바꾼 뒤 `npm run icons` 실행 → 앱 아이콘도 함께 바뀜) |
| 가짜 친구·채팅 데이터 | `src/data/mockData.ts` |
| 설정 탭 메뉴 | `src/pages/settingsMenu.ts` |
