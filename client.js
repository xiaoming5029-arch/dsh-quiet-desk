(() => {
  const id = "dsh-quiet-desk";
  const pair = (light, dark) => ({ light, dark });
  const paper = pair("#ffffff", "#202020");
  const ink = pair("#1a1c1f", "#eeeeee");
  const sidebar = pair("#fafaef", "#1b1b19");
  const active = pair("#ebebe1", "#343430");
  const hover = pair("#0000000a", "#ffffff0f");
  const clear = pair("transparent", "transparent");

  const palette = {
    "--dsw-alias-bg-base": paper,
    "--dsw-alias-bg-layer-1": pair("#ffffff", "#262626"),
    "--dsw-alias-bg-layer-2": pair("#ffffff", "#2c2c2c"),
    "--dsw-alias-bg-layer-3": pair("#ffffff", "#353535"),
    "--dsw-alias-brand-primary": ink,
    "--dsw-alias-brand-text": ink,
    "--dsw-alias-label-primary": ink,
    "--dsw-alias-label-secondary": pair("#474846", "#c6c6c6"),
    "--dsw-alias-label-tertiary": pair("#696969", "#aaaaaa"),
    "--dsw-alias-label-caption": pair("#696969", "#aaaaaa"),
    "--dsw-alias-link": pair("#1663b4", "#84bbff"),
    "--dsw-alias-border-l1": pair("#0000000d", "#ffffff0d"),
    "--dsw-alias-border-l2": pair("#00000017", "#ffffff1c"),
    "--dsw-alias-border-l3": pair("#00000020", "#ffffff24"),
    "--dsw-alias-border-l4": pair("#00000030", "#ffffff36"),
    "--dsw-alias-interactive-bg-hover": hover,
    "--dsw-alias-interactive-bg-active": pair("#00000010", "#ffffff1a"),
    "--dsw-alias-markdown-code-block": pair("#f2f2f2", "#292929"),
    "--dsw-alias-markdown-code-block-banner": pair("#f2f2f2", "#292929"),
    "--dsw-alias-markdown-inline-code": pair("#eaeaea", "#383838"),
    "--dsw-specific-sidebar-fill": sidebar,
    "--dsw-specific-sidebar-tint": sidebar,
    "--dsw-specific-sidebar-wash-top": clear,
    "--dsw-specific-sidebar-wash-bottom": clear,
    "--dsw-specific-sidebar-glass-fill": sidebar,
    "--dsw-specific-sidebar-glass-hover": hover,
    "--dsw-specific-sidebar-nav-item-active": active,
    "--dsw-specific-sidebar-nav-item-active-accent": active,
    "--dsw-specific-input-major": pair("#ffffff", "#2c2c2c"),
    "--dsw-specific-bubble": pair("#f3f3f3", "#333333")
  };

  const css = `
    html body {
      --dsw-font-family: var(--dsh-font-family-text, -apple-system), BlinkMacSystemFont,
        "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif;
      --ds-font-family-code: var(--dsh-font-family-code, ui-monospace),
        "SFMono-Regular", "SF Mono", Menlo, Consolas, "Liberation Mono",
        "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", monospace;
      font-family: var(--dsw-font-family);
    }
    body [data-conversation-content] p > code,
    body [data-conversation-content] li > code {
      font-size: var(--dsh-code-font-size, 16px) !important;
      line-height: 1.25;
      border: 0;
      border-radius: 6px;
      padding-inline: 5px;
    }
    body [data-conversation-content] .md-code-block {
      --dsl-code-block-border-radius: 20px;
      border: 1px solid var(--dsw-alias-border-l1);
      --shiki-token-keyword: light-dark(#a62652, #ff9bad);
      --shiki-token-string: light-dark(#19623e, #9cdca8);
      --shiki-token-constant: light-dark(#1456a0, #8dbfff);
      --shiki-token-comment: light-dark(#626870, #a8afb9);
    }
    body [data-conversation-content] .md-code-block [data-code-block-banner] {
      padding: 11px 16px 7px 20px;
      font: 500 14px/20px var(--dsw-font-family);
    }
    body .md-code-block [data-code-block-banner] :is([class*="_language"], [class*="_infostring"]) {
      color: var(--dsw-alias-label-primary);
      font: inherit;
    }
    body [data-conversation-content] .md-code-block[data-code-wrap]:not([class*="_diffFence"]) pre {
      padding: 5px 20px 14px;
    }
    body [class$="_sidebarCol"]:has([data-sidebar-scrollport]) {
      --dsw-alias-label-primary: light-dark(#474846, #deded9);
      --dsw-alias-label-secondary: light-dark(#60615e, #bcbcb5);
      border-right-color: light-dark(#f2f2e9, #30302e);
    }
    body [class$="_sidebarCol"] [data-sidebar-scrollport]:has([class*="_panelTitle"]) {
      --dsh-sidebar-row-padding: 4px;
      --dsh-sidebar-label-gap: 8px;
      font-size: 16px;
      font-weight: 400;
      grid-template-rows: 0 max-content 6px max-content;
    }
    body [data-sidebar-scrollport] nav[class$="_panelList"]:has([class*="_panelTitle"]) {
      gap: 0;
    }
    body [data-sidebar-scrollport] button[class*="_panelRow"]:has([class*="_panelTitle"]) {
      font: 400 16px/21px var(--dsw-font-family);
      min-height: 31px;
    }
    body [data-sidebar-list-area] [data-row-key] [class*="_title"] {
      font: 400 16px/22px var(--dsw-font-family);
    }
    body [data-sidebar-scrollport] [class*="_folderActive"] {
      color: var(--dsw-alias-label-primary);
    }
    body [data-sidebar-workspace-header] [class*="_sectionLabel"] {
      color: light-dark(#8c8d87, #aaa9a1);
      font: 500 16px/22px var(--dsw-font-family);
    }
    body [data-sidebar-list-area] [data-row-key^="session:"][aria-selected="true"] {
      background-color: var(--dsw-specific-sidebar-nav-item-active);
      font-weight: 500;
    }
    body [class$="_newSessionRow"]:has([class*="_newSessionLabel"]) {
      margin-bottom: 0;
    }
    body button[class$="_newSession"]:has([class*="_newSessionLabel"]) {
      height: 31px;
      font: 400 16px/21px var(--dsw-font-family);
      padding-inline: 0 8px;
      border: none;
      background: transparent;
      border-radius: 8px;
    }
    body button[class$="_newSession"]:has([class*="_newSessionLabel"]):hover {
      background: var(--dsw-alias-interactive-bg-hover);
    }
    body button[class$="_newSession"] [class$="_newSessionContent"]:has([class*="_newSessionLabel"]) {
      justify-content: flex-start;
      gap: 10px;
    }
    body [data-conversation-header-leading] {
      font: 600 15px/22px var(--dsw-font-family);
      color: var(--dsw-alias-label-primary);
    }
    body [data-conversation-content] [class$="_composerHero"] [class$="_headline"] {
      font-size: 26px;
      line-height: 36px;
      font-weight: 500;
      margin-bottom: 14px;
    }
    body [data-conversation-content] [class$="_previewBadge"] {
      color: var(--dsw-alias-label-secondary);
      background: var(--dsw-alias-interactive-bg-hover);
      border-color: transparent;
      font-weight: 400;
    }
    body [data-conversation-content] [class$="_heroWorkspaceRow"] button,
    body [data-composer-card] [data-composer-input] {
      font-family: var(--dsw-font-family);
    }
    body [data-conversation-content] [class$="_heroWorkspaceRow"] {
      order: 1;
      margin-top: 0;
      color: var(--dsw-alias-label-secondary);
    }
    body [data-composer-card] {
      --quiet-stroke: var(--dsw-alias-border-l3);
      --quiet-depth: light-dark(rgb(35 35 35 / 6%), rgb(0 0 0 / 18%));
      border-radius: 22px;
      box-shadow: 0 0 0 1px var(--quiet-stroke), 0 3px 12px var(--quiet-depth);
      padding-top: 12px;
      gap: 12px;
    }
    body [data-composer-card]:focus-within {
      --quiet-stroke: var(--dsw-alias-border-l4);
    }
    body [data-composer-card] button[class$="_primary"] {
      --dsw-alias-button-info-fill: var(--dsw-alias-label-primary);
      --dsw-alias-button-info-hover: light-dark(#393939, #d8d8d8);
      --dsw-alias-label-on-color: var(--dsw-alias-bg-base);
    }
    body [data-composer-card] button[class$="_add"]:not(:hover) {
      background: transparent;
    }
    body [data-message-bubble] {
      border-radius: 18px;
      padding: 10px 16px;
    }
    body [data-composer-dock] {
      color: var(--dsw-alias-label-tertiary);
    }
    @media (min-width: 1024px) {
      body [data-conversation-content]:not([data-conversation-variant="embedded"]) {
        --dsh-chat-content-width-resolved: var(--dsh-chat-user-width, clamp(680px, calc(var(--dsh-conversation-column-width) * .74), 808px));
      }
    }
  `;

  window.__ModuleLoader__.load({
    id,
    factory: () => ({
      inject: ["theme"],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens(id, palette));
      }
    }),
    meta: () => ({ stylesheets: { "quiet-desk.css": { text: () => css } } })
  });
})();
