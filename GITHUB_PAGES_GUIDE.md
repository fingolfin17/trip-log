# GitHub Pages 发布指南

## 1. 创建仓库

1. 打开 GitHub
2. 新建一个仓库
3. 仓库名建议使用 `trip-log`
4. 保持仓库为公开仓库

## 2. 上传文件

把当前项目文件夹里的这些内容上传到仓库根目录：

- `index.html`
- `styles.css`
- `script.js`
- `config.js`
- `manifest.webmanifest`
- `service-worker.js`
- `README.md`
- `assets/`

不要上传个人导出的 CSV 数据文件。

## 3. 开启 GitHub Pages

1. 进入仓库的 `Settings`
2. 打开左侧的 `Pages`
3. 在 `Build and deployment` 中：
   - `Source` 选择 `Deploy from a branch`
   - `Branch` 选择 `main`
   - 文件夹选择 `/ (root)`
4. 保存

## 4. 打开手机版

发布完成后，GitHub 会给出一个网址，通常类似：

```text
https://你的用户名.github.io/trip-log/
```

在手机浏览器打开这个地址：

- iPhone：使用 Safari，点击“分享”，再点“添加到主屏幕”
- Android：使用 Chrome，选择“安装应用”或“添加到主屏幕”

## 5. 导入历史数据

1. 在电脑端点击“导出 CSV”
2. 把 CSV 文件传到手机
3. 在手机端应用里点击“导入 CSV”
4. 选择该文件

## 6. 重要说明

- 仓库里只上传应用代码，不上传个人行程数据
- 目前电脑和手机之间不是自动同步
- 两端数据迁移依靠“导出 CSV / 导入 CSV”
