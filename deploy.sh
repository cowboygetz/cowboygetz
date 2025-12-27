#!/bin/bash
# GitHub Pages 배포 스크립트

echo "🚀 GitHub Pages 배포를 시작합니다..."

# Git 저장소 확인
if [ ! -d ".git" ]; then
    echo "📦 Git 저장소 초기화 중..."
    git init
    git branch -M main
fi

# 원격 저장소 확인 및 추가
if ! git remote | grep -q "origin"; then
    echo "🔗 원격 저장소 추가 중..."
    git remote add origin https://github.com/cowboygetz/cowboygetz.git
fi

# 모든 파일 추가
echo "📝 파일 추가 중..."
git add .

# 커밋
echo "💾 커밋 중..."
git commit -m "Deploy: 정적 블로그 배포 $(date +%Y-%m-%d)"

# 푸시
echo "📤 GitHub에 푸시 중..."
git push -u origin main

echo "✅ 배포 완료!"
echo "🌐 사이트 URL: https://cowboygetz.github.io/cowboygetz/"
echo ""
echo "⚠️  GitHub 저장소의 Settings > Pages에서 배포 소스를 'GitHub Actions'로 설정해주세요."

