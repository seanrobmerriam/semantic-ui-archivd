# Component reference

All 30 components provide matching Astro and React implementations, shared typed variants, and individual Semantic UI primitive CSS. Examples use the repository `@/` alias.

| Component | API and examples | Review fixture |
| --- | --- | --- |
| Button | [README](../../src/components/Button/README.md) | [button](http://localhost:4321/component-checks/button) |
| Card | [README](../../src/components/Card/README.md) | [card](http://localhost:4321/component-checks/card) |
| Navbar | [README](../../src/components/Navbar/README.md) | [navbar](http://localhost:4321/component-checks/navbar) |
| Input | [README](../../src/components/Input/README.md) | [input](http://localhost:4321/component-checks/input) |
| Textarea | [README](../../src/components/Textarea/README.md) | [textarea](http://localhost:4321/component-checks/textarea) |
| Form | [README](../../src/components/Form/README.md) | [form](http://localhost:4321/component-checks/form) |
| Checkbox | [README](../../src/components/Checkbox/README.md) | [checkbox](http://localhost:4321/component-checks/checkbox) |
| Radio | [README](../../src/components/Radio/README.md) | [radio](http://localhost:4321/component-checks/radio) |
| Select | [README](../../src/components/Select/README.md) | [select](http://localhost:4321/component-checks/select) |
| Modal | [README](../../src/components/Modal/README.md) | [modal](http://localhost:4321/component-checks/modal) |
| Dialog | [README](../../src/components/Dialog/README.md) | [dialog](http://localhost:4321/component-checks/dialog) |
| Table | [README](../../src/components/Table/README.md) | [table](http://localhost:4321/component-checks/table) |
| Alert | [README](../../src/components/Alert/README.md) | [alert](http://localhost:4321/component-checks/alert) |
| Message | [README](../../src/components/Message/README.md) | [message](http://localhost:4321/component-checks/message) |
| Badge | [README](../../src/components/Badge/README.md) | [badge](http://localhost:4321/component-checks/badge) |
| Label | [README](../../src/components/Label/README.md) | [label](http://localhost:4321/component-checks/label) |
| Breadcrumb | [README](../../src/components/Breadcrumb/README.md) | [breadcrumb](http://localhost:4321/component-checks/breadcrumb) |
| Pagination | [README](../../src/components/Pagination/README.md) | [pagination](http://localhost:4321/component-checks/pagination) |
| Loader | [README](../../src/components/Loader/README.md) | [loader](http://localhost:4321/component-checks/loader) |
| Divider | [README](../../src/components/Divider/README.md) | [divider](http://localhost:4321/component-checks/divider) |
| Segment | [README](../../src/components/Segment/README.md) | [segment](http://localhost:4321/component-checks/segment) |
| Container | [README](../../src/components/Container/README.md) | [container](http://localhost:4321/component-checks/container) |
| Grid | [README](../../src/components/Grid/README.md) | [grid](http://localhost:4321/component-checks/grid) |
| Header | [README](../../src/components/Header/README.md) | [header](http://localhost:4321/component-checks/header) |
| Icon | [README](../../src/components/Icon/README.md) | [icon](http://localhost:4321/component-checks/icon) |
| List | [README](../../src/components/List/README.md) | [list](http://localhost:4321/component-checks/list) |
| Statistic | [README](../../src/components/Statistic/README.md) | [statistic](http://localhost:4321/component-checks/statistic) |
| Progress | [README](../../src/components/Progress/README.md) | [progress](http://localhost:4321/component-checks/progress) |
| Accordion | [README](../../src/components/Accordion/README.md) | [accordion](http://localhost:4321/component-checks/accordion) |
| Tabs | [README](../../src/components/Tabs/README.md) | [tabs](http://localhost:4321/component-checks/tabs) |

## Local verification

Run `npm run check`, `npm run build`, then start `npm run dev -- --background --host 127.0.0.1 --port 4321` and run `npm run test:components`. Manage the server with `npm run astro -- dev status`, `logs`, and `stop`. Chromium must be installed for Playwright.

Publishing, package export maps, and a separate documentation website are outside this implementation scope.
