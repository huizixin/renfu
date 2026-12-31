#!/usr/bin/env sh
# 只设置当前仓库的本地 git 身份，绝不修改全局配置。
set -eu

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "请在 renfu 仓库目录内运行本脚本" >&2
  exit 1
fi

git config --local user.name "惠子鑫"
git config --local user.email "zixin_hui@163.com"

echo "已设置本仓库提交身份：$(git config --local user.name) <$(git config --local user.email)>"
echo "提交时请使用：git commit -s  （生成 Signed-off-by: 惠子鑫 <zixin_hui@163.com>）"
echo "未修改任何 git 全局配置。"
