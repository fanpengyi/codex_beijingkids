# 2026 北京幼儿园入园政策工具

React + Vite 单页应用，重点整理大兴区与北京经济技术开发区的幼儿园入园入口、政策状态、咨询电话、园所数据来源和专题解读。

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## gpt-image-2 assets

当前项目已接入图片路径：

- `public/images/hero-daxing-kindergarten.png`
- `public/images/hero-etown-kindergarten.png`
- `public/images/article-map.png`
- `public/images/article-fees.png`
- `public/images/article-checklist.png`

如果 PNG 不存在，React 会自动回落到同目录下的 SVG 占位图。

生成 gpt-image-2 图片前，先在本机设置 `OPENAI_API_KEY`，然后运行：

```powershell
powershell -ExecutionPolicy Bypass -File scripts\generate-gpt-image2.ps1
```

覆盖已有图片：

```powershell
powershell -ExecutionPolicy Bypass -File scripts\generate-gpt-image2.ps1 -Force
```

图片提示词位于 `scripts/imagegen-prompts.jsonl`。所有提示都要求不生成政策文字、标识、官方印章或可读招牌。

## Policy data

核心数据在 `src/data/policies.ts`：

- 大兴区：官方入口、咨询电话、2026 招生公告待核验状态、园所名单来源。
- 北京经济技术开发区：官方入口、咨询电话、园所名录、2026 新增普惠学位线索。
- 全市背景：北京市适龄幼儿入园服务平台、咨询电话 PDF、学前教育法、北京市免费学前教育方案。

页面核验日期固定显示为 `2026-05-21`。
