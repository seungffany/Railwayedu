# Railworks — 다엘이 철도 교육용 시뮬레이터

지하철 · 한국 여객철도 · 해외 여객철도. 정적 WebGL 앱이며 별도의 서버, npm 설치 또는 빌드 과정이 필요하지 않습니다.

## GitHub Pages 배포

1. GitHub에서 저장소를 생성합니다 (예: railworks). 공개 게시 전에 사용자가 보유한 외부 차량 모델·로고·음원의 배포 권한을 확인합니다.
2. 이 폴더 안의 파일과 하위 폴더를 저장소의 main 브랜치 루트에 업로드합니다. .nojekyll 파일도 포함합니다.
3. 저장소 Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save.
4. GitHub가 제공한 Pages 주소에서 실행합니다. 보통 https://<username>.github.io/railworks/ 형식입니다. 주소는 실제 저장소 이름에 따라 달라집니다.
5. 이후 main 브랜치에 수정 내용을 올리면 해당 주소가 갱신됩니다.

> GitHub Pages는 일반적으로 인터넷에 공개됩니다. 비공개 저장소에서도 사이트 접근성이 공개일 수 있으므로 사적 정보 또는 배포 권한이 불확실한 자산은 게시하지 마세요.

## 로컬에서 테스트

폴더에서 python -m http.server 8000 실행 후 http://localhost:8000/ 를 엽니다. 모델 파일은 fetch로 필요한 차량만 불러오므로 file:// 직접 열기는 지원하지 않습니다.

## 프로젝트 구조

- index.html, scripts/index.js: 철도 분류 전환
- metro.html, passenger.html: 화면별 마크업
- styles/: 화면 CSS
- scripts/metro.js, scripts/passenger.js: 3D 엔진과 주행·구동원리
- scripts/bootstrap.js: URL 매개변수와 모델 지연 로딩
- assets/models/: 압축 GLB 모델 파일
- assets/audio/: 기존 주행음·경적 데이터 (브라우저 캐시 공유)

## v7 변경 사항

- 브로켄 철도 BR 99.23–24, 기관차 + 객차 2량, 1m 협궤, 증기·피스톤·연결봉 및 5축 동륜
- 한국 가상 도심과 한강철교, 여의도 63빌딩
- 일본 가상 도심과 후지산 배경
- 프랑스 전원·마을, 독일 하르츠 산악림
- 기존 지하철, 열차 선택, 구동원리, 줌·이동 조작 유지

배경은 실제 노선 재현이 아니라 교육용 가상 경관입니다. 기존 차량 자산의 출처와 라이선스를 확인한 다음 외부 공개 여부를 결정하세요.
