# GitHub Pages 배포 가이드

이 가이드는 정적 블로그를 GitHub Pages에 배포하는 방법을 설명합니다.

## 사전 준비

1. GitHub 저장소가 생성되어 있어야 합니다: https://github.com/cowboygetz/cowboygetz.git
2. Git이 설치되어 있어야 합니다.

## 배포 단계

### 1. Git 저장소 초기화 및 연결

```bash
# Git 저장소 초기화 (이미 초기화되어 있다면 생략)
git init

# 원격 저장소 추가
git remote add origin https://github.com/cowboygetz/cowboygetz.git

# 현재 브랜치를 main으로 설정
git branch -M main
```

### 2. 파일 커밋 및 푸시

```bash
# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: 정적 블로그 배포"

# GitHub에 푸시
git push -u origin main
```

### 3. GitHub Pages 설정

1. GitHub 저장소 페이지로 이동: https://github.com/cowboygetz/cowboygetz
2. **Settings** 탭 클릭
3. 왼쪽 메뉴에서 **Pages** 클릭
4. **Source** 섹션에서:
   - **Deploy from a branch** 선택
   - **Branch**: `gh-pages` 또는 **GitHub Actions** 선택
5. **Save** 클릭

### 4. GitHub Actions 활성화

1. 저장소의 **Actions** 탭으로 이동
2. 워크플로우가 자동으로 실행됩니다
3. 첫 배포는 몇 분 정도 소요될 수 있습니다
4. 배포가 완료되면 **Actions** 탭에서 확인할 수 있습니다

### 5. 사이트 접속

배포가 완료되면 다음 URL로 접속할 수 있습니다:
- `https://cowboygetz.github.io/cowboygetz/`

## 주의사항

### 정적 빌드 제한사항

- **API Routes 작동 안 함**: `/api/*` 경로는 정적 빌드에서 작동하지 않습니다
- **관리자 페이지**: `/admin` 페이지는 개발 환경에서만 사용 가능합니다
- **서버 사이드 기능**: 모든 기능은 클라이언트 사이드에서만 작동합니다

### 빌드 확인

로컬에서 빌드 테스트:

```bash
npm run build
```

빌드된 파일은 `out` 폴더에 생성됩니다.

## 문제 해결

### 배포가 실패하는 경우

1. **Actions** 탭에서 오류 로그 확인
2. `package.json`의 의존성 확인
3. `next.config.js`의 `output: 'export'` 설정 확인

### 사이트가 표시되지 않는 경우

1. GitHub Pages 설정에서 Source가 올바르게 설정되었는지 확인
2. 배포가 완료되었는지 확인 (몇 분 소요될 수 있음)
3. 브라우저 캐시 삭제 후 다시 시도

## 업데이트 배포

코드를 수정한 후:

```bash
git add .
git commit -m "업데이트 내용 설명"
git push origin main
```

GitHub Actions가 자동으로 빌드하고 배포합니다.

