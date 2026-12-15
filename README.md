# Paw & Bloom

React + Vite 기반 반려동물 정보 웹사이트입니다.

## 실행 방법

Node.js 20 이상을 설치한 뒤 프로젝트 폴더에서 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시되는 주소(보통 http://localhost:5173)를 엽니다.

## 배포 전 빌드 확인

```bash
npm run build
npm run preview
```

## GitHub Pages 배포

1. 이 프로젝트 파일 전체를 GitHub 저장소의 최상위(root)에 업로드합니다. ZIP 파일 자체를 저장소에 올리는 것이 아니라 압축을 푼 파일과 폴더를 올려야 합니다.
2. 기본 브랜치 이름을 `main`으로 설정합니다.
3. GitHub 저장소에서 Settings → Pages로 이동합니다.
4. Build and deployment의 Source를 **GitHub Actions**로 선택합니다.
5. Actions 탭에서 `Deploy Paw and Bloom to GitHub Pages` 작업이 성공했는지 확인합니다.
6. 성공하면 `https://사용자명.github.io/저장소명/` 주소로 접속합니다.

## 링크 수정

`src/App.jsx` 맨 위의 `LINKS` 객체에서 주소를 변경합니다.

- `youtube.dog`: 강아지 케어 영상 검색
- `youtube.cat`: 고양이 케어 영상 검색
- `youtube.bird`: 반려조 케어 영상 검색
- `game`: 미니게임 주소 (입력 전에는 버튼 비활성화)
- `products`: GenBody 동물용 진단제품 페이지
- `animalProtection`: 동물보호정보 사이트

유튜브 링크는 검색 결과로 연결됩니다. 최근 1년 이내 조회수 1위 영상을 자동으로 보장하지 않습니다.

## 참고

현재 프로젝트는 정적 프런트엔드 사이트이며 회원가입, 데이터베이스, 실제 기부금 결제 기능은 포함하지 않습니다.
