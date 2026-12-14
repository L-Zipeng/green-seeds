# 绿色种子计划 · Green Seeds Project

中文版保留原有主页 `/`。英文主页位于 `/en/`。两种语言的项目内页均可进入新闻中心，中文路径为 `/news/`，英文路径为 `/en/news/`。

项目、导师、参与细则、常见问题、获奖与学员档案、法律声明和错误页均有中英文版本。各内页右上角的语言按钮可打开对应页面。2016 年颁奖报道保留原有中英文网址，历史附件及外部报道保留来源语言。

## 本地预览

从仓库根目录启动本地服务器，再打开 `http://localhost:8000/news/` 或 `http://localhost:8000/en/news/`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## 新增新闻和照片

1. 在 `news/updates.json` 里新增一条新闻。使用唯一的英文短网址 `slug`，填写活动时期 `period` 和两种语言的栏目、标题、导语与正文。活动时期支持 `YYYY`、`YYYY-MM` 或 `YYYY-MM-DD`。有原文时，在 `url` 填入 HTTPS 链接。
2. 把已确认可公开使用的活动照片放到 `news/media/<slug>/`。支持 JPEG、PNG、WebP 和 AVIF。用 `cover` 设置封面。要把照片放在某一段落后，在两种语言的对应段落填写同一个 `id`，再把照片列在 `section_photos` 的对应键下。使用 `gallery` 可在文末添加图组。每张照片都需要中英文替代文字，也可以分别添加图注和摄影署名。填写照片的 `width` 和 `height` 可以让页面在图片加载前预留位置。
3. 重新生成新闻页面，然后检查两种语言。提交时一并包含内容、照片和生成的 HTML。

```sh
python3 scripts/update_news.py
python3 scripts/update_news.py --check
```

下面是照片字段的格式示例。把示例文件名和图注换成实际内容。

```json
{
    "cover": {
        "file": "group-photo.jpg",
        "zh-CN": {
            "alt": "学员与受访机构工作人员的合影",
            "caption": "曼谷访学期间，学员与受访机构工作人员合影。",
            "credit": "摄影署名"
        },
        "en": {
            "alt": "Participants with staff from the host organization",
            "caption": "Participants meet the host organization during the Bangkok study visit.",
            "credit": "Photo credit"
        }
    },
    "section_photos": {}
}
```

新闻列表和正文使用仓库内的静态页面。通过 GitHub 上传照片后，仍需按以上步骤更新内容并生成页面，之后再通过发布分支部署。
