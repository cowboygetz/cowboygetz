@echo off
REM GitHub Pages 배포 스크립트 (Windows)

echo 🚀 GitHub Pages 배포를 시작합니다...

REM Git 저장소 확인
if not exist ".git" (
    echo 📦 Git 저장소 초기화 중...
    git init
    git branch -M main
)

REM 원격 저장소 확인 및 추가
git remote | findstr /C:"origin" >nul
if errorlevel 1 (
    echo 🔗 원격 저장소 추가 중...
    git remote add origin https://github.com/cowboygetz/cowboygetz.git
)

REM 모든 파일 추가
echo 📝 파일 추가 중...
git add .

REM 커밋
echo 💾 커밋 중...
git commit -m "Deploy: 정적 블로그 배포 %date%"

REM 푸시
echo 📤 GitHub에 푸시 중...
git push -u origin main

echo ✅ 배포 완료!
echo 🌐 사이트 URL: https://cowboygetz.github.io/cowboygetz/
echo.
echo ⚠️  GitHub 저장소의 Settings ^> Pages에서 배포 소스를 'GitHub Actions'로 설정해주세요.

pause

