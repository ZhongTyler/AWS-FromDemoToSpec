# FromDemoToSpec

Original work by ZhongTyler is licensed under [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). Section 2 excludes Anthropic and other defined parties. Independent users may choose their tools for their own non-Anthropic purposes. Third-party material and earlier versions retain their respective terms.

[2.4.0 · Release and recovery](docs/releases/2.4.0.md)

<!-- release:2.4.0 -->
Six recipes and nine-domain routing support complete slices, representative runs, incremental Specs and selective adoption in ongoing projects.

[简体中文](README.md)

Develop playable prototypes and evidence-based production handoffs.

This repository is the independent publication authority for FromDemoToSpec. Start with the [domain guide](README.md) and the [module contract](module.json). Follow the listed runtime prerequisites. User projects, facts, accounts and runtime stay in user-owned locations. AWS and meta are optional collaboration and governance integrations.

```text
python .module/module_manager.py verify
python .module/module_manager.py related
python .module/module_manager.py audit --target <workspace> --modules <related-id>
python .module/module_manager.py fetch --target <workspace> --modules <related-id> --apply
```

Review existing workflows, ownership and interfaces before retrieval. The manager reuses a matching verified module and preserves existing directories and edits. Fetching a peer does not run its services or complete a business integration. See [cooperation](docs/module-cooperation.md) for handoff and recovery.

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

The [AWS overview](https://github.com/ZhongTyler/AgentWorkSpace) presents the full module network. This module retains original third-party notices and the reviewed 1.30.0 source record. Independent module versioning starts at 2.0.0.

## Tiny HTML demos

Use `node scripts/demo-project.mjs init --project <new-project> --name <name>` to preview and add `--apply` to create a new single-file project. Run `node scripts/demo-project.mjs check --project <project>` for the scoped checks. See [workflow and limits](docs/tiny-demo.md). For a maintained multi-file build, optionally use the independent GameProject HTML template.
