# Momentum 文档索引

本目录存放 Momentum 的开发者文档（架构、领域说明、部署与排错等）。
开发入口见 [CONTRIBUTING.md](../CONTRIBUTING.md)。`plans/` 和 `history/` 是历史材料，
不定义当前开发流程；实现、配置和迁移文件是对应行为的可执行依据。

## 功能概览

- **功能总览**：[FEATURES_OVERVIEW](FEATURES_OVERVIEW.md) - 所有功能模块的完整说明
- **测试指南**：[TESTING_GUIDE](guides/TESTING_GUIDE.md) - 自动化测试、CI 与人工测试场景

## 快速入口

- 架构总览：[ARCHITECTURE](guides/ARCHITECTURE.md)
- 设计系统（颜色令牌、字体、按钮）：[DESIGN_SYSTEM](guides/DESIGN_SYSTEM.md)
- 数据库 Schema：[DATABASE_SCHEMA](api/DATABASE_SCHEMA.md)
- 部署：[DEPLOYMENT](guides/DEPLOYMENT.md)
- 调试：[DEBUGGING_GUIDE](guides/DEBUGGING_GUIDE.md)
- 性能基准：[PERFORMANCE_BENCHMARKS](guides/PERFORMANCE_BENCHMARKS.md)
- 持久化操作与恢复：[OPERATIONS_RECOVERY](guides/OPERATIONS_RECOVERY.md)
- 缓存与派生状态：[CACHING_STRATEGY](guides/CACHING_STRATEGY.md)
- 安全扫描约定与未关闭问题：[SECURITY_SCANNING](guides/SECURITY_SCANNING.md)

## 指南

- 入门：[for-beginners](guides/for-beginners.md)
- 链编辑器：[CHAIN_EDITOR_GUIDE](guides/CHAIN_EDITOR_GUIDE.md)
- 手动迁移：[apply-migration](guides/apply-migration.md)
- 性能基准与优化：[PERFORMANCE_BENCHMARKS](guides/PERFORMANCE_BENCHMARKS.md)
- 自控力背景阅读（EN）：[How to Improve Self-Control by edmond EN](guides/How%20to%20Improve%20Self-Control%20by%20edmond%20EN.md)
- 自控力背景阅读（中文）：[如何提高自制力？-edmond的回答](guides/如何提高自制力？-edmond的回答.md)

## 领域文档

- [DOMAIN_CHAINS](features/DOMAIN_CHAINS.md)
- [DOMAIN_SESSIONS](features/DOMAIN_SESSIONS.md)
- [DOMAIN_RULES](features/DOMAIN_RULES.md)
- [DOMAIN_RSIP](features/DOMAIN_RSIP.md)
- [DOMAIN_BETTING](features/DOMAIN_BETTING.md)
- [DOMAIN_IMPORT_EXPORT](features/DOMAIN_IMPORT_EXPORT.md)
- [DOMAIN_RECYCLE_BIN](features/DOMAIN_RECYCLE_BIN.md)
- [DOMAIN_GROUPS](features/DOMAIN_GROUPS.md)

## 功能文档

- 每日打卡：[DAILY_CHECKIN_SUMMARY](features/DAILY_CHECKIN_SUMMARY.md)
- 宠物系统：[PET_FEATURE](features/PET_FEATURE.md)
- 计时器：[TIMER_FEATURE_SUMMARY](features/TIMER_FEATURE_SUMMARY.md)
- 分组视图增强：[GROUP_VIEW_ENHANCEMENTS](features/GROUP_VIEW_ENHANCEMENTS.md)
- 声音系统：[SOUND_FEATURE](features/SOUND_FEATURE.md)
- 回收箱（中文）：[README-回收箱功能](features/README-回收箱功能.md)
- 时间限定功能（中文）：[时间限定功能说明](features/时间限定功能说明.md)
- RSIP 任务联动：[RSIP_TASK_INTEGRATION](features/RSIP_TASK_INTEGRATION.md)
- RSIP 分析与推荐：[RSIP_INSIGHTS](features/RSIP_INSIGHTS.md)
- RSIP 国策库：[RSIP_POLICY_LIBRARY](features/RSIP_POLICY_LIBRARY.md)
- RSIP 轮次历史：[RSIP_RUN_HISTORY](features/RSIP_RUN_HISTORY.md)

## API

- 每日打卡 API：[daily-checkin-api-guide](api/daily-checkin-api-guide.md)

## 模块文档

- [EXCEPTION_RULE_SYSTEM](modules/EXCEPTION_RULE_SYSTEM.md) - 例外规则系统设计
- [EXCEPTION_RULES](modules/EXCEPTION_RULES.md) - 例外规则模块的目标与范围
- [RSIP_PROTOCOL](modules/RSIP_PROTOCOL.md) - RSIP 协议概述
- [CHAIN_TAGS](modules/CHAIN_TAGS.md) - 链条标签与旧类型迁移

## 历史记录

- [Agent harness audit — 2026-09-11](history/2026-09-11-agent-harness-audit.md)
- [功能核对：代码、issues 与 Edmond 原文](history/MOMENTUM_FEATURES_VERIFIED.md)
- [Computer-use 实测报告 — 2026-09-06](history/MOMENTUM_COMPUTER_USE_TEST_REPORT_2026-09-06.md)（证据在 [computer-use-2026-09-06](history/computer-use-2026-09-06/)）
- [缺陷修复报告 — 2026-09-08](history/MOMENTUM_BUGFIX_REPORT_2026-09-08.md)
- [线上测试与控制台错误核查 — 2026-02-11](history/qa-2026-02-11/momentumctdp_netlify_test_2026-02-11.md)
- [历史遗留问题分析 — 2026-01-13](history/dapper-bouncing-sedgewick.md)
- [旧的手动诊断 SQL](history/sql/README.md)（早于当前的 RLS 与 RPC 权限，不要直接在生产库运行）
- 计划文档：[plans/](plans/)
- [FIXES_SUMMARY](history/FIXES_SUMMARY.md)
- [TOUCH_FIX_SUMMARY](history/TOUCH_FIX_SUMMARY.md)
- [CRITICAL_FIXES_APPLIED](history/CRITICAL_FIXES_APPLIED.md)

### 复盘（Postmortem）

- [README](history/postmortem/README.md)
