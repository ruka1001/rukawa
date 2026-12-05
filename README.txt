装懂同伴 Agent Demo - GitHub Pages 部署包

1. 将 index.html 和 .nojekyll 上传到 GitHub 仓库 ruka1001/rukawa 的 main 分支根目录。
2. 打开仓库 Settings -> Pages。
3. Build and deployment -> Source 选择 Deploy from a branch。
4. Branch 选择 main，文件夹选择 /(root)，点击 Save。
5. 等待 GitHub Actions 构建完成后，在 Pages 页面点击 Visit site。

注意：网页使用浏览器端调用 SiliconFlow API。演示者需要在页面中自行输入 API Key；不要将 API Key 写入公开仓库文件。

题库扩展：新增概念和题目统一放在 questions.js 中（SUBJECT_CONCEPTS、EXTRA_EXAM_BANK、EXTRA_AUTHORED_VARIANTS、EXTRA_TRANSFER_BANK）。修改后只需重新部署仓库即可。

移动端与二维码：页面已做窄屏适配；二维码文件 qr.png 指向 https://ruka1001.github.io/rukawa/，若更换部署域名，需要重新生成二维码后替换 qr.png。
