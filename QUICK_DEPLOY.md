# 빠른 배포 가이드

## 🚀 즉시 배포하기

### 방법 1: 배포 스크립트 실행 (가장 간단)

프로젝트 폴더에서 `deploy.bat` 파일을 더블클릭하거나, 명령 프롬프트에서 실행:

```cmd
deploy.bat
```

### 방법 2: Git 명령어 직접 실행

명령 프롬프트(cmd)를 열고 다음 명령어를 순서대로 실행하세요:

```cmd
cd "C:\Users\cowbo\OneDrive\문서\Cursor\TEST_30\블로그실습"

git init
git branch -M main
git remote add origin https://github.com/cowboygetz/cowboygetz.git
git add .
git commit -m "Deploy: 정적 블로그 배포"
git push -u origin main
```

**참고**: 이미 Git 저장소가 초기화되어 있다면 `git init`과 `git remote add`는 생략하고 나머지만 실행하세요.

### 방법 3: GitHub Desktop 사용

1. GitHub Desktop 설치: https://desktop.github.com/
2. GitHub Desktop에서 저장소 추가
3. 모든 변경사항 커밋
4. 푸시 버튼 클릭

## ⚙️ GitHub Pages 설정

코드 푸시 후 반드시 해야 할 일:

1. https://github.com/cowboygetz/cowboygetz 접속
2. **Settings** 탭 클릭
3. 왼쪽 메뉴에서 **Pages** 클릭
4. **Source**에서 **GitHub Actions** 선택
5. **Save** 클릭

## ✅ 배포 확인

- Actions 탭에서 워크플로우 실행 확인
- 약 3-5분 후 https://cowboygetz.github.io/cowboygetz/ 접속

