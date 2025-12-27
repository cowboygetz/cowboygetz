# GitHub Pages 배포 가이드

이 가이드는 정적 블로그를 GitHub Pages에 배포하는 단계별 가이드입니다.

## 📋 사전 준비

1. ✅ GitHub 저장소 생성: https://github.com/cowboygetz/cowboygetz.git
2. ✅ Git 설치 확인
3. ✅ Node.js 설치 확인

## 🚀 배포 단계

### 방법 1: 자동 배포 스크립트 사용 (Windows)

1. **배포 스크립트 실행**
   ```bash
   deploy.bat
   ```

### 방법 2: 수동 배포

#### 1단계: Git 저장소 초기화

```bash
# Git 저장소 초기화 (이미 초기화되어 있다면 생략)
git init

# 원격 저장소 추가
git remote add origin https://github.com/cowboygetz/cowboygetz.git

# 현재 브랜치를 main으로 설정
git branch -M main
```

#### 2단계: 파일 커밋 및 푸시

```bash
# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: 정적 블로그 배포"

# GitHub에 푸시
git push -u origin main
```

### 3단계: GitHub Pages 설정

1. **GitHub 저장소 페이지로 이동**
   - https://github.com/cowboygetz/cowboygetz

2. **Settings 탭 클릭**
   - 저장소 상단 메뉴에서 **Settings** 클릭

3. **Pages 메뉴 선택**
   - 왼쪽 사이드바에서 **Pages** 클릭

4. **배포 소스 설정**
   - **Source** 섹션에서 **GitHub Actions** 선택
   - 또는 **Deploy from a branch** 선택 후 **main** 브랜치 선택

5. **Save 클릭**

### 4단계: GitHub Actions 확인

1. **Actions 탭으로 이동**
   - 저장소 상단 메뉴에서 **Actions** 클릭

2. **워크플로우 실행 확인**
   - "Deploy to GitHub Pages" 워크플로우가 자동으로 실행됩니다
   - 첫 배포는 약 3-5분 정도 소요됩니다

3. **배포 완료 확인**
   - 워크플로우가 성공적으로 완료되면 초록색 체크 표시가 나타납니다

### 5단계: 사이트 접속

배포가 완료되면 다음 URL로 접속할 수 있습니다:

🌐 **https://cowboygetz.github.io/cowboygetz/**

## ⚠️ 중요 사항

### 정적 빌드 제한사항

다음 기능들은 정적 빌드에서 작동하지 않습니다:

- ❌ **API Routes** (`/api/*`): 서버 사이드 API는 작동하지 않습니다
- ❌ **관리자 페이지** (`/admin`): 개발 환경에서만 사용 가능합니다
- ❌ **서버 사이드 기능**: 모든 기능은 클라이언트 사이드에서만 작동합니다

### 로컬 빌드 테스트

배포 전에 로컬에서 빌드 테스트:

```bash
# 빌드
npm run build

# 빌드된 파일 확인
# out 폴더에 정적 파일이 생성됩니다
```

## 🔄 업데이트 배포

코드를 수정한 후:

```bash
git add .
git commit -m "업데이트 내용 설명"
git push origin main
```

GitHub Actions가 자동으로 빌드하고 배포합니다.

## 🐛 문제 해결

### 배포가 실패하는 경우

1. **Actions 탭에서 오류 로그 확인**
   - 빨간색 X 표시를 클릭하여 오류 상세 확인

2. **일반적인 문제들**
   - `package.json`의 의존성 확인
   - `next.config.js`의 `output: 'export'` 설정 확인
   - Node.js 버전 확인 (20 이상 권장)

### 사이트가 표시되지 않는 경우

1. **GitHub Pages 설정 확인**
   - Settings > Pages에서 Source가 올바르게 설정되었는지 확인

2. **배포 완료 대기**
   - 배포는 몇 분 소요될 수 있습니다
   - Actions 탭에서 배포 상태 확인

3. **브라우저 캐시 삭제**
   - Ctrl + Shift + R (Windows)
   - Cmd + Shift + R (Mac)

### 404 에러가 발생하는 경우

- URL에 `/cowboygetz`가 포함되어 있는지 확인
- `next.config.js`의 `basePath` 설정 확인

## 📝 참고사항

- 첫 배포는 시간이 걸릴 수 있습니다 (3-5분)
- 이후 업데이트는 더 빠릅니다 (1-2분)
- GitHub Actions는 무료로 사용할 수 있습니다
- 배포된 사이트는 공개적으로 접근 가능합니다

## 🎉 완료!

배포가 완료되면 블로그가 전 세계 어디서나 접근 가능합니다!

