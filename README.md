# FromDemoToSpec · Agent 游戏原型工作流 v2

ZhongTyler 的原创内容采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)。第 2 条排除 Anthropic 等指定主体。独立用户为自身目的使用时可自行选择工具。第三方内容保留各自许可，旧版本按随附许可使用。

[2.4.0 · 代表性可玩片段与分阶段验收](docs/releases/2.4.0.md)

<!-- release:2.4.0 -->
六套制作配方与九域路由接入完整切片、代表性全程、Spec增量和已有项目选择性采用。新方法按有限试用验证，用户核心玩法认可仍由用户提供。


[English](README.en.md)

## 独立使用与相关模块

本仓是 FromDemoToSpec 的独立发布内容。按下方业务入口开始，实际环境要求见模块文档与 [module.json](module.json)。AWS 与 meta 可以按需要提供跨模块协作和宿主治理，当前用户授权与已有宿主规则保持权威。

模块相关能力、数据交接和安装审阅见 [协作说明](docs/module-cooperation.md)。只读取本次任务需要的入口，用户项目、账号、资料和工具运行环境按各业务文档放在包外。

```text
python .module/module_manager.py verify
python .module/module_manager.py related
python .module/module_manager.py audit --target <workspace> --modules <related-id>
python .module/module_manager.py fetch --target <workspace> --modules <related-id> --apply
```

先审阅已有同类模块、输入输出和数据归属，再按实际需要执行获取。已有同版本模块通过身份与库存核对后复用，具体业务接线沿协作说明决定。

<!-- module-panorama:start -->
```mermaid
flowchart LR
    brainstorm["Brainstorm"]
    fromdemotospec["FromDemoToSpec"]
    game_analysis_decision["GameAnalysisDecision"]
    game_presentation["GamePresentation"]
    game_project["GameProject"]
    knowledge["Knowledge"]
    meta["Meta"]
    prototype_assets["PrototypeAssets"]
    research["Research"]
    skills["Skills"]
    fromdemotospec -.-> brainstorm
    fromdemotospec -.-> game_analysis_decision
    fromdemotospec -.-> game_presentation
    fromdemotospec -.-> game_project
    fromdemotospec -.-> knowledge
    fromdemotospec -.-> meta
    fromdemotospec -.-> prototype_assets
    fromdemotospec -.-> research
    fromdemotospec -.-> skills
```

虚线表示可选协作。具体用途与接口见 module.json 和协作说明。 / Dashed edges indicate optional cooperation. See module.json and the cooperation guide.
<!-- module-panorama:end -->

提供从需求到可玩原型、体验迭代和Agent正式开发接续的协议、模板与工具。首次V1需要完整闭环、功能、理解、表现反馈、可靠性和追溯共同达标；90+必须有用户本人对核心玩法的真实认可。

直接告诉Agent：“按FromDemoToSpec制作原型，目标体验是……，已有约束是……。请自主完成规则、表现和内部检查，到可玩V1后集中交我试玩。”

从[命令入口](00-command-manual.md)进入[制作流程](protocols/prototype-workflow.md)、[质量](protocols/quality-and-evidence.md)、[表现](protocols/presentation.md)与[交付](protocols/handoff-and-production.md)。小体量后续重建用[single-file](paths/single-file.md)；保留工程继续开发用[maintained-project](paths/maintained-project.md)，实现前明确正式环境与引擎。

[项目入口](templates/project-entry.md)、[设计底稿](templates/design-baseline.md)、[决定与问题](templates/decisions-and-issues.md)、[验证与交付](templates/verification-and-delivery.md)由Agent维护，可合并而不要求用户填表。[设计模块](design-modules/README.md)按需使用；正式开发用[功能切片](templates/production-slice.md)。[单文件示例](examples/single-file-workflow.md)与[可持续示例](examples/maintained-workflow.md)是虚构填写参考，没有游戏或真人验收。

工具见[scripts](scripts/README.md)，项目状态字段与局限见[项目工具](docs/project-tools.md)。[资源支持](experience-kits/README.md)与[GameAnalysisDecision](adapters/game-analysis-decision/README.md)在实际具备对应能力时按需用；工具转换不意味着外部分析已运行。不能自动入库、外发或扩大项目范围。

本包不包含引擎工程模板、真实Demo或整套资产库；具体工程起点在真实项目中建立并运行验证。框架合同PASS不能替代游戏品质、用户认可、真实接收或跨项目成本收益。

## Tiny HTML demos

Use `node scripts/demo-project.mjs init --project <new-project> --name <name>` to preview and add `--apply` to create a new single-file project. Run `node scripts/demo-project.mjs check --project <project>` for the scoped checks. See [workflow and limits](docs/tiny-demo.md). For a maintained multi-file build, optionally use the independent GameProject HTML template.
