# Quiet Desk · 简约桌面

Quiet Desk 是为 DeepSeek Harness 0.3 系列设计的第三方主题。它参考 Codex 桌面端的配色，保留 Harness 的会话、模型和工具操作。

![Quiet Desk 浅色模式](assets/light.png)

## 安装

在 DeepSeek Harness 中打开「插件 → 添加插件 → 安装第三方插件」，将下方地址粘贴到「包名或地址」，点击「安装」。

```text
https://github.com/xiaoming5029-arch/dsh-quiet-desk
```

安装后，在「已安装插件」中开启「Quiet Desk · 简约桌面」。关闭插件即可恢复原有外观。若提示重启，请完全退出后重新打开 Harness。

### 从本地目录安装

也可以[下载 ZIP](https://github.com/xiaoming5029-arch/dsh-quiet-desk/archive/refs/heads/main.zip)，解压到固定目录。在同一安装窗口粘贴直接包含 `package.json` 和 `cordis.patch.yml` 的文件夹完整路径。使用本地目录安装后请保留该目录。两种方式均无需自行编译。

## 外观

- 浅色模式使用米白色侧栏（`#FAFAEF`）、深灰文字（`#474846`）、灰色分组标题（`#8C8D87`）和白色主区。深色模式使用暖炭灰色侧栏。
- 侧栏文字为 16px。对话正文和代码默认均为 16px，行高分别为 26px 和 24px。Windows 上默认使用 Segoe UI 和微软雅黑 UI，代码优先使用 Consolas。
- Harness 中已保存的字号和字体设置优先。要匹配下图，在「设置 → 通用」中将正文和代码字号分别设为 16。终端字体和字号不变。
- 新会话页将工作区和模式选择移到输入框下方。已有对话保留手动调整的阅读宽度。

![JSON、SQL、纯文本和行内代码示例](assets/code.png)

## 兼容性

按 0.3.0-rc.2 运行时适配，在独立 Web 配置中验证。部分样式依赖客户端组件的类名后缀，版本升级或其他外观插件替换组件后，局部显示可能有差异。没有外部运行依赖、网络请求或配置写入。

## 深色模式

下图来自 Harness 0.3.0-rc.2 独立 Web 环境。桌面端的窗口边框和标题栏可能略有不同。

![深色模式](assets/dark.png)

## English

Quiet Desk is a community theme for DeepSeek Harness 0.3. It pairs a cream sidebar with a white conversation area in light mode and switches to charcoal in dark mode. Sidebar labels, conversation text and code default to 16px. Saved text and code preferences take priority. Workspace and mode controls sit below the new-chat composer.

Open **Plugins → Add plugin → Install third-party plugin** and enter the repository URL above. No build step is required. If you install from an extracted ZIP, keep the local directory in place. Disable Quiet Desk to restore the previous appearance.

## License

[MIT](LICENSE) © 2026 xiaoming5029-arch
