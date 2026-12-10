# RSIP 国策库

归档已移除的国策节点，保留内化进度，支持随时恢复到国策树的任意位置。

---

## 概述

当国策节点因违反或手动删除而从活跃树中移除时，其历史数据会沉淀到国策库中。国策库保留了每条国策的累计执行天数、内化进度和使用次数，用户可以在后续轮次中从库中恢复已验证的国策，而非从零开始。

---

## 数据模型

### RSIPLibraryEntry

```typescript
interface RSIPLibraryEntry {
  id: string;
  title: string;
  rule: string;
  type?: string;
  emoji?: string;
  cumulativeExecutionDays: number; // 跨轮次累计执行天数
  internalizationProgress: number; // 内化进度 0-100
  lastActiveAt: Date; // 最后活跃时间
  timesUsed: number; // 使用次数（被恢复的次数）
  useTimer?: boolean;
  timerMinutes?: number;
  isPassive?: boolean; // 是否为被动国策
  originalParentId?: string; // 最近一次归档时的父节点 ID，顶层国策没有
  originalParentTitle?: string; // 该父节点当时的标题，父节点已删除时用于提示
}
```

`originalParentId` / `originalParentTitle` 在归档时写入（`archiveToLibrary`，
以及服务端的 `archive_rsip_nodes_and_remove`）。同一条目再次归档时以最新位置为准，
顶层国策会清空这两个字段。功能上线前归档的条目没有这两个字段。

---

## 数据库表

### rsip_policy_library

```sql
CREATE TABLE rsip_policy_library (
  id UUID NOT NULL,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  rule TEXT NOT NULL,
  type TEXT,
  emoji TEXT,
  cumulative_execution_days INTEGER NOT NULL DEFAULT 0,
  internalization_progress NUMERIC(5,2) NOT NULL DEFAULT 0
    CHECK (internalization_progress >= 0 AND internalization_progress <= 100),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  times_used INTEGER NOT NULL DEFAULT 0,
  use_timer BOOLEAN NOT NULL DEFAULT FALSE,
  timer_minutes INTEGER,
  is_passive BOOLEAN NOT NULL DEFAULT FALSE,
  original_parent_id UUID,       -- 20261210010000 起；无外键
  original_parent_title TEXT,    -- 20261210010000 起
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, id)
);
```

RLS 策略：用户只能管理自己的国策库条目。

`original_parent_id` 不设外键：父节点之后可能被删除，删除节点也不应牵连国策库。
数据库尚未执行该迁移时，客户端写入会自动去掉这两列，国策库照常可用，只是条目
不记录原位置。导入的条目会获得新 ID，因此不带原位置。

---

## 关键文件

| 文件                                            | 职责                            |
| ----------------------------------------------- | ------------------------------- |
| `src/types/rsip.ts`                             | `RSIPLibraryEntry` 类型定义     |
| `src/hooks/domains/rsip/libraryOperations.ts`   | 归档与恢复（含原父节点）        |
| `src/components/rsip/RSIPPolicyLibrary.tsx`     | 国策库 UI 组件                  |
| `src/components/RSIPView.tsx`                   | RSIP 主视图（library tab 入口） |
| `src/infra/storage/supabase/rsip.ts`            | Supabase 存储实现               |
| `src/infra/storage/supabase/rsipLibraryRows.ts` | 国策库行构造与缺列回退          |

---

## UI 组件：RSIPPolicyLibrary

国策库面板通过 RSIP 主视图的 library tab 访问，展示以下内容：

- **条目卡片**：每条归档国策显示标题、规则描述、内化进度条、累计做到天数和进出国策库次数
- **恢复操作**：「恢复到」下拉框的默认值取决于原父节点：
  - 原父节点仍在国策树中：默认恢复到原位置，选项显示为「原位置：早睡」
    （用父节点当前的标题），排在「顶层」之前，树中不再重复列出它。
  - 原父节点已不在树中：默认「顶层」，卡片下方提示原来挂在哪条国策下面。
  - 没有原父节点（顶层国策或旧条目）：默认「顶层」。

  用户仍可改选「顶层」或树中任意国策；已选的国策若随后离开国策树，选择回到默认值。
  恢复后的国策获得新 ID，从 E0（新建）重新开始，累计做到天数保留；恢复成功会弹出提示。
  原父节点按 ID 匹配：如果它自己也被违反移除后又恢复，会是一个新 ID，子国策就默认
  恢复到顶层。

- **排序**：按最后活跃时间倒序排列

---

## 相关文档

- [DOMAIN_RSIP.md](./DOMAIN_RSIP.md) - RSIP 领域文档
- [RSIP_INSIGHTS.md](./RSIP_INSIGHTS.md) - RSIP 分析与推荐
- [RSIP_RUN_HISTORY.md](./RSIP_RUN_HISTORY.md) - 轮次历史
