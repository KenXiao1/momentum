import type { TranslationKey } from '../translations';

/** Chinese UI text, loaded on demand through `i18n/catalog.ts`. */
export const zhTranslations = {
  'rsip.splitTemplate.sleep.goal': '早睡早起',
  'rsip.splitTemplate.sleep.bedtime.title': '23:00 前入睡',
  'rsip.splitTemplate.sleep.bedtime.rule': '22:45 开始睡前流程，23:00 前上床。',
  'rsip.splitTemplate.sleep.noScreen.title': '睡前断屏',
  'rsip.splitTemplate.sleep.noScreen.rule': '22:30 后手机仅保留闹钟功能。',
  'rsip.splitTemplate.exercise.goal': '稳定运动',
  'rsip.splitTemplate.exercise.changeClothes.title': '回家立刻换运动服',
  'rsip.splitTemplate.exercise.changeClothes.rule':
    '下班到家 10 分钟内换好运动服。',
  'rsip.splitTemplate.exercise.minimumDose.title': '最低运动量',
  'rsip.splitTemplate.exercise.minimumDose.rule':
    '每天至少完成 10 分钟步行或拉伸。',
  'rsip.splitTemplate.diet.goal': '饮食控制',
  'rsip.splitTemplate.diet.mealPrep.title': '提前备餐',
  'rsip.splitTemplate.diet.mealPrep.rule': '工作日晚间准备次日午餐。',
  'rsip.splitTemplate.diet.snackCutoff.title': '晚间零食拦截',
  'rsip.splitTemplate.diet.snackCutoff.rule': '21:00 后不摄入高糖零食。',
  'rsip.interaction.toleranceRemaining':
    '国策组「{groupTitle}」还能承受这次违反，组里其他国策不受影响。',
  'rsip.interaction.toleranceExhausted':
    '国策组「{groupTitle}」的违反次数已用完，这次违反会让整组国策一起移入国策库。',
  'rsip.interaction.kept': '已记下：今天做到了「{title}」。',
  'rsip.interaction.promoted': '{icon}「{title}」升为「{phase}」了。',
  'rsip.interaction.linkedTaskTitle': '接着处理联动的任务？',
  'rsip.interaction.linkedTaskStart':
    '已记为做到。这条国策联动了任务「{targetChainName}」，现在开始吗？',
  'rsip.interaction.linkedTaskSchedule':
    '已记为做到。这条国策联动了任务「{targetChainName}」，现在安排时间吗？',
  'rsip.interaction.linkedTaskAccept': '好',
  'rsip.interaction.linkedTaskDecline': '先不用',
  'rsip.rsipPolicyLibrary.status':
    '累计做到 {days} 天（内化进度 {progress}%）· 进出国策库 {times} 次',
  'rsip.rsipModeSwitch.mode': '模式',
  'rsip.rsipModeSwitch.free': '自由',
  'rsip.rsipModeSwitch.strict': '严格',
  'rsip.rsipModeSwitch.strictExplain':
    '严格：每天最多新增 1 条，每天记录每条是否做到；连续做到会升级。',
  'rsip.rsipModeSwitch.freeExplain':
    '自由：随时新增，不限条数；不记录每天是否做到。',
  'rsip.rsipModeSwitch.openStreak': '已连续 {days} 天打开国策树',
  'rsip.rsipModeSwitch.leaveStrictTitle': '切到自由模式？',
  'rsip.rsipModeSwitch.leaveStrictMessage':
    '严格模式的约束来自「每天只加一条」和每天记录。切到自由模式后可以随意新增，每日记录和升级进度会隐藏，切回来后恢复显示，数据不会丢。',
  'rsip.rsipModeSwitch.leaveStrictConfirm': '切到自由模式',
  'rsip.rsipModeSwitch.stayStrict': '留在严格模式',
  'rsip.rsipPhaseBadge.new': '新建',
  'rsip.rsipPhaseBadge.stable': '稳定',
  'rsip.rsipPhaseBadge.internalized': '内化',
  'rsip.rsipPhaseBadge.newHint': '新建（E0）：连续做到 7 天升为「稳定」',
  'rsip.rsipPhaseBadge.stableHint': '稳定（E1）：连续做到 21 天升为「内化」',
  'rsip.rsipPhaseBadge.internalizedHint':
    '内化（E2）：已经成了习惯，可以加强化层',
  'rsip.rsipPhaseProgress.internalized': '已内化：这条已经成了习惯',
  'rsip.rsipPhaseProgress.toNextPhase': '再连续做到 {days} 天升为「{phase}」',
  'rsip.rsipPhaseProgress.streak': '已连续 {days} 天',
  'rsip.rsipPhaseProgress.label': '升级进度',
  'rsip.rsipViolationDialog.reinforcementWarning':
    '这条国策有强化层，这次违反只扣掉 1 层（+{currentLevel} → +{nextLevel}），国策本身保留。',
  'rsip.rsipViolationDialog.removalWarning':
    '这条国策和下面列出的 {count} 条会一起移出国策树，存入国策库。之后可以在国策库恢复，但稳定阶段和连续天数会从零开始。',
  'rsip.rsipViolationDialog.removalWarningSingle':
    '这条国策会移出国策树，存入国策库。之后可以在国策库恢复，但稳定阶段和连续天数会从零开始。',
  'rsip.rsipRunHistory.collapseNodeTitle': '（{title}）',
  'rsip.rsipRunHistory.durationDays': '{days} 天',
  'rsip.rsipRunHistory.runNumber': '第 {number} 轮',
  'rsip.rsipRunHistory.runSummary': '持续 {days} 天 · 最多 {count} 条国策',
  'errors.detail.databaseReadOnly':
    '数据库处于只读模式，写入被拒绝（可能是 Supabase 免费额度/磁盘空间/项目状态导致）。请到 Supabase Dashboard 检查用量与项目状态。',
  'errors.detail.network':
    '网络错误：无法连接到 Supabase，请检查网络或稍后重试。',
  'errors.detail.auth': '登录状态异常或已过期，请重新登录后再试。',
  'errors.detail.rls':
    '权限不足（RLS 拒绝）。请确认已登录，并检查 Supabase 的 RLS Policy 是否允许当前操作。',
  'errors.detail.timeLimitRequired':
    '任务群保存失败：需要设置时间限制（timeLimitHours）。可先用默认值 24 小时。',
  'errors.detail.timeLimitPositive':
    '任务群保存失败：时间限制必须是正数（建议 1-168 小时）。',
  'errors.detail.rateLimited': '请求过于频繁（429），请稍后重试。',
  'errors.detail.projectPaused':
    'Supabase 项目可能处于暂停/唤醒中，请等待片刻再试。',
  'errors.detail.code': '错误码: {code}',

  'rsipInsights.recommendations.grouping.title': '把相关的国策分成组',
  'rsipInsights.recommendations.grouping.rationale':
    '国策多又没分组时，一次违反可能连带移除比预想更多的国策。',
  'rsipInsights.recommendations.grouping.createGroups':
    '先为相关分支建立 1-2 个国策组。',
  'rsipInsights.recommendations.grouping.faultTolerance':
    '每组先允许违反 1 次。',
  'rsipInsights.recommendations.grouping.relatedNodes':
    '把互相依赖的国策放进同一组。',
  'rsipInsights.recommendations.reinforcement.title': '给已内化的国策加强化层',
  'rsipInsights.recommendations.reinforcement.rationale':
    '有了强化层，以后违反只扣一层，国策不会被移除。',
  'rsipInsights.recommendations.reinforcement.prioritizeNodes':
    '先强化这些：{nodes}',
  'rsipInsights.recommendations.reinforcement.weeklyLevel':
    '每连续做到一周，加 1 层强化。',
  'rsipInsights.recommendations.passive.title': '让环境替你守住一部分',
  'rsipInsights.recommendations.passive.rationale':
    '最近有违反，而被动国策很少。被动国策靠环境自动做到（比如定时勿扰、手机放客厅），不消耗意志力。',
  'rsipInsights.recommendations.passive.unstableBranches':
    '在经常违反的那条分支下，至少加 1 条被动国策。',
  'rsipInsights.recommendations.passive.preferAutomation':
    '优先改设置、改环境，而不是靠硬撑。',
  'rsipInsights.recommendations.passive.markNodes':
    '给这类国策打开「被动国策」开关，方便追踪。',
  'rsipInsights.recommendations.automation.title': '把任务和国策联动起来',
  'rsipInsights.recommendations.automation.rationale':
    '目前还没有联动。联动可以在你完成任务时自动记录国策。',
  'rsipInsights.recommendations.automation.startWithTaskCompleted':
    '先设置：任务完成时，把对应的国策记为做到。',
  'rsipInsights.recommendations.automation.addPromptStartChain':
    '关键任务再加：国策记为做到时，提示开始任务。',
  'rsipInsights.recommendations.automation.keepConfirmMode':
    '一开始让「国策带动任务」的联动先问你再执行。',
  'rsipInsights.recommendations.rebuild.title': '从国策库重建',
  'rsipInsights.recommendations.rebuild.rationale':
    '最近几轮越来越短。先把以前做到过的国策恢复回来，而不是只加新的。',
  'rsipInsights.recommendations.rebuild.restoreLibraryEntries':
    '从国策库恢复 1–2 条累计做到天数最多的国策。',
  'rsipInsights.recommendations.rebuild.limitNewHighRiskPolicies':
    '这周最多加 1 条难做到的新国策。',
  'rsipInsights.recommendations.fallback.sleep':
    '替代方案：先固定起床时间，再逐步提前入睡。',
  'rsipInsights.recommendations.fallback.exercise':
    '替代方案：使用 5 分钟最低运动版本。',
  'rsipInsights.recommendations.fallback.diet':
    '替代方案：每天先替换 1 个高糖项目。',
  'rsipInsights.recommendations.fallback.default':
    '替代方案：先降级为 10 分钟版本，持续 7 天。',
  'rsipInsights.recommendations.ruralFirst.title': '从容易的国策重新开始',
  'rsipInsights.recommendations.ruralFirst.rationale':
    '近期的违反和结束的轮次说明，难度大、位置关键的国策没守住。先从违反损失小、通常能做到的国策重建（「农村包围城市」）。',
  'rsipInsights.recommendations.ruralFirst.freezeNodes':
    '暂时搁置这些风险高的国策：{nodes}',
  'rsipInsights.recommendations.ruralFirst.freezeUnstablePolicy':
    '把 1 条总是违反的难国策暂停 3–7 天。',
  'rsipInsights.recommendations.ruralFirst.prioritizeCandidates':
    '先稳住这些：{nodes}',
  'rsipInsights.recommendations.ruralFirst.promoteLowCostPolicies':
    '集中精力做 2–3 条违反损失小的国策。',
  'rsipInsights.recommendations.split.title': '把「{title}」拆小',
  'rsipInsights.recommendations.split.rationale':
    '这条违反代价高、又经常违反，说明它可能太大了。',
  'rsipInsights.recommendations.split.microPolicies':
    '用「把大目标拆成几条小国策」拆成 3–5 条小国策。',
  'rsipInsights.recommendations.split.passiveGuardrail':
    '其中至少包含 1 条被动国策。',
  'rsipInsights.recommendations.split.executionTime':
    '每条小国策最多花 10–20 分钟。',
  'rsipInsights.listSeparator': '、',
  'chainEditor.presets.trigger.headphones': '戴上降噪耳机',
  'chainEditor.presets.trigger.ide': '打开编程软件',
  'chainEditor.presets.trigger.desk': '坐到书房书桌前',
  'chainEditor.presets.trigger.workoutClothes': '换上运动服',
  'chainEditor.presets.trigger.coffee': '准备一杯咖啡',
  'chainEditor.presets.trigger.custom': '自定义触发器',
  'chainEditor.presets.signal.snapFingers': '打响指',
  'chainEditor.presets.signal.phoneAlarm': '设置手机闹钟',
  'chainEditor.presets.signal.deskBell': '按桌上的铃铛',
  'chainEditor.presets.signal.startBooking': '说"开始预约"',
  'chainEditor.presets.signal.custom': '自定义信号',
  'chainEditor.presets.trigger.taskGroupContainer': '任务群容器',
  'chainEditor.presets.trigger.firstSubtask': '开始第一个子任务',
  'chainTree.types.unit': '基础单元',
  'chainTree.types.group': '任务群',
  'chainTree.types.assault': '突击单元',
  'chainTree.types.recon': '侦查单元',
  'chainTree.types.command': '指挥单元',
  'chainTree.types.special_ops': '特勤单元',
  'chainTree.types.engineering': '工程单元',
  'chainTree.types.quartermaster': '炊事单元',
  'intro.nav.signIn': '登录',
  'intro.nav.signUp': '注册',
  'intro.nav.startJourney': '开启旅程',
  'intro.nav.startJourneySubtext': '开源项目，免费使用。',
  'intro.hero.tag': 'MOMENTUM v2.0',
  'intro.hero.titleline1': '掌控你的',
  'intro.hero.titleline2': '专注协议',
  'intro.hero.desc':
    '基于数学模型的自制力解决方案。通过 CTDP 科学模型彻底破解拖延症。',
  'intro.theory.title': '理论基石',
  'intro.theory.desc': '行为经济学的数学框架。',
  'intro.theory.modelTitle': '积分模型',
  'intro.theory.insightTitle': '关键洞察',
  'intro.theory.insightDesc':
    '大脑倾向于短期多巴胺奖励。我们修正权重函数 W(τ) 以重塑长期价值优先级。',
  'intro.theory.valueFunc.title': '价值函数 V(τ)',
  'intro.theory.valueFunc.desc': '未来价值估算',
  'intro.theory.weightFunc.title': '权重函数 W(τ)',
  'intro.theory.weightFunc.desc': '时间偏好贴现',
  'intro.theory.cards.social.title': '干扰源',
  'intro.theory.cards.social.desc': '高冲动 · 净负值',
  'intro.theory.cards.work.title': '深度工作',
  'intro.theory.cards.work.desc': '低冲动 · 净正值',
  'intro.principles.title': '核心法则',
  'intro.principles.list.0.title': '神圣座位',
  'intro.principles.list.0.desc': '价值压缩',
  'intro.principles.list.0.detail': '将整个链条的价值绑定到单一触发动作。',
  'intro.principles.list.1.title': '判例法',
  'intro.principles.list.1.desc': '二元约束',
  'intro.principles.list.1.detail': '对破窗效应零容忍。要么重置，要么允许。',
  'intro.principles.list.2.title': '线性时延',
  'intro.principles.list.2.desc': '阻力平移',
  'intro.principles.list.2.detail': '利用15分钟缓冲期绕过启动惯性。',
  'intro.features.title': '系统模块',
  'intro.features.desc': '为心流状态而工程化设计。',
  'intro.features.list.0.title': '链条管理',
  'intro.features.list.0.desc': '独立的执行线程。',
  'intro.features.list.1.title': '预约系统',
  'intro.features.list.1.desc': '启动惯性缓冲。',
  'intro.features.list.2.title': '规则判决',
  'intro.features.list.2.desc': '严格的逻辑执行。',
  'intro.features.list.3.title': '数据分析',
  'intro.features.list.3.desc': '可视化的进阶。',
  'intro.benefits.title': '为何选择',
  'intro.benefits.list.0.title': '科学构建',
  'intro.benefits.list.0.desc': '经数学验证的模型。',
  'intro.benefits.list.1.title': '即时生效',
  'intro.benefits.list.1.desc': '零适应时间。',
  'intro.benefits.list.2.title': '持久稳固',
  'intro.benefits.list.2.desc': '反脆弱设计。',
  'intro.openProject': '在 GitHub 打开项目',
  'intro.features.heading': '为心流状态而工程化设计的系统',
  'intro.localMode': '切换到本地模式',
  'intro.scrollDown': '向下滚动',
  'intro.theory.heading': '用数学重构自制力',
  'intro.principles.heading': '三大法则',
  'intro.illustration.title': 'Proof, not vibes.',
  'intro.illustration.diagramAlt': 'CTDP 积分模型图',
  'time.hoursMinutes': '{hours}小时{minutes}分钟',
  'time.hours': '{hours}小时',
  'time.minutes': '{minutes}分钟',
  'time.minutesSeconds': '{minutes}分钟{seconds}秒',
  'time.seconds': '{seconds}秒',
  'time.lessThanMinute': '不到1分钟',
  'time.spent': '完成用时：{duration}',
  'time.last': '上次用时：{duration}',
  'time.first': '首次执行',
  'time.expired': '已过期',
  'time.unlimited': '无时间限制',
  'time.noFixedDuration': '无固定时长',
  'time.minimumDuration': '{label}（至少 {minimum}）',
  'time.dayAgo': '{count}天前',
  'time.daysAgo': '{count}天前',
  'time.hourAgo': '{count}小时前',
  'time.hoursAgo': '{count}小时前',
  'pet.stage.egg': '蛋',
  'pet.stage.baby': '幼崽',
  'pet.stage.child': '幼年',
  'pet.stage.teen': '少年',
  'pet.stage.adult': '成年',
  'pet.stage.elder': '元老',
  'pet.stats.fullness': '饱食度',
  'pet.stats.happiness': '快乐值',
  'pet.stats.health': '健康值',
  'rsip.type.policy': '国策',
  'rsip.type.habit': '习惯',
  'rsip.type.reward': '奖励',
  'rsip.type.penalty': '惩罚',
  'rsip.type.ritual': '仪式',
  'rsip.type.goal': '目标',
  'rsip.type.trigger': '触发器',
  'rsip.type.reminder': '提醒',
  'counts.completion': '{count} 次完成',
  'counts.completions': '{count} 次完成',
  'counts.ruleAvailable': '{count} 个可用规则',
  'counts.rulesAvailable': '{count} 个可用规则',
  'counts.recycleItem': '回收箱 • {count} 项',
  'counts.recycleItems': '回收箱 • {count} 项',
  'counts.ruleUsedOnce': '使用 {count} 次',
  'counts.ruleUsedMany': '使用 {count} 次',
  'counts.rulePreviouslyUsedOnce': '使用过 {count} 次',
  'counts.rulePreviouslyUsedMany': '使用过 {count} 次',
  'counts.entries': '{count} 条',
  'dashboard.hero.protocolDescription':
    '基于链式时延协议理论，通过{sacredSeat}、{precedent}和{timeDelay}，帮助你建立强大的习惯链条',
  'dashboard.hero.sacredSeat': '神圣座位原理',
  'dashboard.hero.precedent': '下必为例原理',
  'dashboard.hero.timeDelay': '线性时延原理',
  'export.chainCountOne': '当前共有 {count} 条任务链',
  'export.chainCountMany': '当前共有 {count} 条任务链',
  'sessions.pauseResume.saveFailed': '暂停或恢复尚未保存，请重试。',
  'chainEditor.description.title': '任务描述',
  'chainEditor.description.hint': '详细描述任务内容和目标',
  'chainEditor.description.placeholder':
    '具体要做什么？例如：完成 CS61A 项目的第一部分',
  'common.loading': '加载中…',
  'common.back': '返回',
  'chainEditor.editTitle': '编辑链条',
  'chainEditor.createTitle': '创建新链条',
  'chainEditor.editSubtitle': '编辑链条',
  'chainEditor.createSubtitle': '创建链条',
  'language.english': '英文',
  'language.chinese': '中文',
  'settings.diagnostics.title': '本地诊断',
  'settings.diagnostics.description':
    '仅在此设备保留最近 7 天最多 200 条错误类别和耗时记录，不含账号信息、任务内容、网址或错误原文，不会自动发送。',
  'settings.diagnostics.export': '导出诊断',
  'settings.diagnostics.clear': '清除诊断',
  'settings.diagnostics.saved': '诊断已导出。',
  'settings.diagnostics.failed': '导出失败，请重试。',
  'settings.diagnostics.cleared': '诊断已清除。',
  'settings.title': '个人设置',
  'settings.button': '设置',
  'settings.language.title': '语言',
  'settings.language.description': '选择界面显示语言',
  'dashboard.hero.nextStep': '选择一条任务链开始',
  'app.appShell.appShellView.initializing': '正在初始化…',
  'app.appShell.appShellView.initializingApplication': '正在初始化应用',
  'app.appShell.appShellView.skipToMainContent': '跳转到主要内容',
  'app.appShell.appShellView.loadFailedTitle': '数据加载失败',
  'app.appShell.appShellView.loadFailedDescription':
    '没有任何数据被修改。数据加载成功前暂停编辑，避免不完整的数据覆盖已有记录。',
  'app.appShell.appShellView.retryLoad': '重试',
  'app.appShell.appShellView.unknownTask': '未知任务',
  'accountModal.usingLocalStorageNoAccountRequired':
    '当前使用本地存储模式，无需账号登录',
  'accountModal.loadingAccount': '正在获取账号信息...',
  'accountModal.retryLoadingUserInfo': '重试加载用户信息',
  'accountModal.retry': '重试',
  'accountModal.userInfoNotFound': 'User info not found',
  'accountModal.close': '关闭',
  'authForm.accountCreatedPleaseCheckYourEmailToConfirm':
    '账号已创建！请检查邮箱完成确认。',
  'authForm.signUpFailedCheckTheConsoleForDetailsThen':
    '注册失败，请重试（详情见控制台）',
  'authForm.signInFailedCheckTheConsoleForDetailsThen':
    '登录失败，请重试（详情见控制台）',
  'authForm.anUnexpectedErrorOccurredCheckTheConsoleForDetails':
    '发生了意外错误（详情见控制台）',
  'authForm.goBack': '返回',
  'authForm.createAccount': '创建账号',
  'authForm.welcomeBack': '欢迎回来',
  'authForm.startYourJourneyToMastery': '开启你的掌控之旅',
  'authForm.enterYourCredentialsToContinue': '输入账号信息以继续',
  'authForm.email': '邮箱',
  'authForm.enterYourEmail': '输入邮箱地址',
  'authForm.password': '密码',
  'authForm.enterYourPassword': '输入密码',
  'authForm.hidePassword': '隐藏密码',
  'authForm.showPassword': '显示密码',
  'authForm.signIn': '登录',
  'authForm.alreadyHaveAnAccount': '已有账号？',
  'authForm.donTHaveAnAccount': '没有账号？',
  'authForm.switchToSignIn': '切换到登录',
  'authForm.switchToSignUp': '切换到注册',
  'authForm.signUp': '注册',
  'authForm.switchToLocalMode': '切换到本地模式',
  'authForm.forgotPassword': '忘记密码？',
  'authForm.resetPasswordTitle': '重置密码',
  'authForm.resetPasswordDescription':
    '输入账号邮箱，我们会发送一封用于设置新密码的邮件。',
  'authForm.sendResetLink': '发送重置邮件',
  'authForm.resetLinkSent':
    '如果该邮箱已注册，重置邮件已经发出。请在本浏览器中打开邮件里的链接来设置新密码。',
  'authForm.resetLinkSentNative':
    '如果该邮箱已注册，重置邮件已经发出。邮件链接会在浏览器中打开 Momentum 网页版，在那里设置新密码后，回到这里登录。',
  'authForm.resetRequestFailed': '重置邮件发送失败，请稍后再试。',
  'authForm.backToSignIn': '返回登录',
  'authForm.emailLinkInvalid': '该邮件链接无效或已过期，请重新申请。',
  'passwordRecovery.title': '设置新密码',
  'passwordRecovery.description': '为 {email} 设置一个新密码。',
  'passwordRecovery.newPassword': '新密码',
  'passwordRecovery.confirmPassword': '确认新密码',
  'passwordRecovery.tooShort': '密码至少需要 {count} 个字符。',
  'passwordRecovery.mismatch': '两次输入的密码不一致。',
  'passwordRecovery.save': '保存新密码',
  'passwordRecovery.saved': '密码已更新。',
  'passwordRecovery.failed': '密码更新失败，请重试。',
  'passwordRecovery.skip': '暂不修改',
  'accountDeletion.title': '删除账号',
  'accountDeletion.description':
    '将永久删除你的云端账号及其同步的全部数据：任务链、完成历史、RSIP 国策、积分和押注记录。此操作无法撤销。仅保存在本设备上的数据（例如宠物和例外规则）不受影响。',
  'accountDeletion.exportHint': '如果以后可能还需要这些数据，请先导出备份。',
  'accountDeletion.start': '删除账号…',
  'accountDeletion.confirmEmailLabel': '输入你的邮箱以确认',
  'accountDeletion.passwordLabel': '当前密码',
  'accountDeletion.confirm': '永久删除',
  'accountDeletion.cancel': '取消',
  'accountDeletion.deleting': '正在删除…',
  'accountDeletion.wrongPassword': '密码错误，未删除任何数据。',
  'accountDeletion.unavailable': '服务器尚未启用删除账号功能，未删除任何数据。',
  'accountDeletion.signInAgain':
    '为了账号安全，请退出登录并重新登录后再删除账号。未删除任何数据。',
  'accountDeletion.failed': '删除账号失败，请重试。',
  'accountDeletion.deleted': '你的账号已删除。',
  'settings.errorReporting.title': '发送错误报告',
  'settings.errorReporting.description':
    '通过 Sentry 向开发者发送崩溃信息（错误消息、调用栈、应用版本、设备类型）。不会附带你的账号、邮箱或保存的数据，但错误消息本身可能提到出错的操作。默认关闭。',
  'chainTags.section': '标签',
  'chainTags.sectionHint': '用自己的标签给链条分类，一条链可以有多个标签。',
  'chainTags.none': '还没有标签',
  'chainTags.newTag': '新标签',
  'chainTags.namePlaceholder': '标签名称',
  'chainTags.colorLabel': '颜色',
  'chainTags.add': '添加',
  'chainTags.cancel': '取消',
  'chainTags.manage': '管理标签',
  'chainTags.close': '完成',
  'chainTags.nameLabel': '{name} 的名称',
  'chainTags.deleteTag': '删除 {name}',
  'chainTags.confirmDelete': '从所有链条上删除「{name}」？',
  'chainTags.confirm': '删除',
  'chainTags.colors.violet': '紫',
  'chainTags.colors.blue': '蓝',
  'chainTags.colors.cyan': '青',
  'chainTags.colors.emerald': '绿',
  'chainTags.colors.amber': '黄',
  'chainTags.colors.orange': '橙',
  'chainTags.colors.rose': '红',
  'chainTags.colors.pink': '粉',
  'chainTags.colors.slate': '灰',
  'chainTags.more': '+{count}',
  'chainTags.errors.emptyName': '请输入标签名称。',
  'chainTags.errors.nameTooLong': '最多 {max} 个字符。',
  'chainTags.errors.duplicateName': '已经有同名的标签了。',
  'chainTags.errors.saveFailed': '标签保存失败，已重新加载，请再试一次。',
  'chainTags.saveFailedAfterChain':
    '链条已保存，但标签没有保存成功，请重新编辑再试。',
  'chainTags.filter.label': '按标签筛选链条',
  'chainTags.filter.all': '全部',
  'chainTags.filter.tagWithCount': '{name}，{count} 条链条',
  'chainTags.filter.showing': '显示 {shown} / {total} 项',
  'chainTags.filter.noMatches': '没有链条带这些标签。',
  'chainTags.filter.clear': '显示全部链条',
  'dailyReminder.title': '每日提醒',
  'dailyReminder.subtitle': '仅在本设备提醒',
  'dailyReminder.toggle': '每天提醒我',
  'dailyReminder.time': '提醒时间',
  'dailyReminder.needsNotifications': '需要先在设置中开启通知，才能收到提醒。',
  'dailyReminder.webHint': '网页版只有在页面打开时才会提醒。',
  'dailyReminder.notificationTitle': '该开始「{chainName}」了',
  'dailyReminder.notificationBody': '从神圣座位开始：{trigger}',
  'dailyReminder.notificationBodyPlain': '打开 Momentum 开始吧。',
  'weeklyReview.title': '本周回顾',
  'weeklyReview.range': '{start} – {end}',
  'weeklyReview.completions': '完成次数',
  'weeklyReview.focus': '专注时长',
  'weeklyReview.successRate': '成功率',
  'weeklyReview.activeDays': '活跃天数',
  'weeklyReview.activeDaysValue': '{days}/7',
  'weeklyReview.lastWeek': '上周 {value}',
  'weeklyReview.noValue': '—',
  'weeklyReview.hoursMinutes': '{hours} 小时 {minutes} 分',
  'weeklyReview.minutesOnly': '{minutes} 分钟',
  'weeklyReview.chart': '每天完成次数',
  'weeklyReview.day': '{date}：完成 {completions} 次，专注 {focus}',
  'weeklyReview.daysSummary': '本周共完成 {completions} 次',
  'weeklyReview.topChains': '完成最多',
  'weeklyReview.chainLine': '{completions} 次 · {focus}',
  'weeklyReview.deletedChain': '已删除的链',
  'chainDetail.hours.title': '专注时段',
  'chainDetail.hours.subtitle': '按完成时间统计',
  'chainDetail.hours.bar': '{range}：完成 {completions} 次，失败 {failures} 次',
  'chainDetail.hours.summary': '最常在 {range} 完成（{completions} 次）',
  'chainDetail.hours.empty': '还没有完成记录',
  'chainDetail.streak.title': '连击走势',
  'chainDetail.streak.subtitle': '最近 {count} 次记录（按完成历史计算）',
  'chainDetail.streak.point': '{date}：连击 {streak}',
  'chainDetail.streak.failedPoint': '{date}：失败，连击归零',
  'chainDetail.streak.summary': '最高连击 {best} · 当前 {current}',
  'chainDetail.activity.title': '打卡记录',
  'chainDetail.activity.subtitle': '最近 {weeks} 周',
  'chainDetail.activity.summary':
    '{days} 天共完成 {completions} 次 · 最长连续 {streak} 天',
  'chainDetail.activity.day':
    '{date}：完成 {completions} 次，失败 {failures} 次',
  'chainDetail.activity.less': '少',
  'chainDetail.activity.more': '多',
  'focusMode.timerAnnouncement.remaining': '剩余 {minutes} 分钟',
  'focusMode.timerAnnouncement.lastMinute': '剩余不到 1 分钟',
  'focusMode.timerAnnouncement.elapsed': '已专注 {minutes} 分钟',
  'focusMode.sessionEndAlarm.title': '专注时间到',
  'focusMode.sessionEndAlarm.body':
    '「{chainName}」已到计划时长，回来记录完成吧。',
  'interruptedOperation.title': '有一次未完成的保存需要你处理',
  'interruptedOperation.description':
    'Momentum 在保存过程中被关闭，之后本机数据又发生了变化，因此无法安全地完成那次保存。请先导出本机数据备份，再保留当前数据继续使用；那次未完成的更改会被放弃。',
  'interruptedOperation.export': '导出本机数据',
  'interruptedOperation.continue': '保留当前数据并继续',
  'interruptedOperation.exported': '备份已保存。',
  'interruptedOperation.exportFailed': '备份保存失败，请重试。',
  'interruptedOperation.continueFailed': '无法继续，请导出备份后联系支持。',
  'remoteChanges.message': '你的数据已在其他设备上更新。',
  'remoteChanges.hint': '重新加载即可看到最新内容，本页未保存的编辑会丢失。',
  'remoteChanges.reload': '重新加载',
  'remoteChanges.dismiss': '稍后',
  'tray.show': '显示 Momentum',
  'tray.quit': '退出',
  'authWrapper.authenticating': '正在验证身份…',
  'authWrapper.authenticatingVariant2': '验证中',
  'auxiliaryJudgment.bookingRuleAdjudication': '辅助链规则判定',
  'auxiliaryJudgment.bookingRuleAdjudicationVariant2': '辅助链规则判定',
  'auxiliaryJudgment.itLooksLikeYourBehaviorDidNotMatchTheBooking':
    '你似乎做出了与预约承诺不符的行为。请描述具体情况并选择处理方式：',
  'auxiliaryJudgment.signal': '预约信号',
  'auxiliaryJudgment.completion': '完成条件',
  'auxiliaryJudgment.duration': '预约时长',
  'auxiliaryJudgment.chainAuxiliaryDurationMin': '{chainAuxiliaryDuration}分钟',
  'auxiliaryJudgment.userInterruptedBooking': '用户主动中断预约',
  'chunkLoadErrorBoundary.theAppWasUpdatedPleaseReload':
    '应用资源已更新，请重新加载。',
  'chunkLoadErrorBoundary.theAppHitAnErrorPleaseReload':
    '页面出现异常，请重新加载。',
  'chunkLoadErrorBoundary.aVersionMismatchWasDetectedThisUsuallyHappensAfter':
    '检测到资源版本不一致，这通常发生在新版本发布后。',
  'chunkLoadErrorBoundary.theCurrentViewCannotContinueRenderingReloadUsuallyRecovers':
    '当前页面无法继续渲染，刷新后通常可以恢复。',
  'chunkLoadErrorBoundary.reloadApp': '重新加载应用',
  'dailyCheckin.loadingCheckInData': '加载签到数据...',
  'dailyCheckin.dailyCheckInUnavailable': '签到功能暂不可用',
  'dailyCheckin.toggleCheckIn': '展开/折叠签到',
  'dailyCheckin.dailyCheckIn': '每日签到',
  'dailyCheckin.refresh': '刷新数据',
  'dailyCheckin.checkInNow': '立即签到',
  'dailyCheckin.checkingIn': '签到中...',
  'dailyCheckin.bestStreak': '最佳记录：连续',
  'dailyCheckin.days': '天',
  'dailyCheckinDemo.demoMode': '🚀 演示模式',
  'dailyCheckinDemo.dailyCheckIn10Points': '每日签到 +10 积分',
  'dailyCheckinDemo.checkInDailyToEarn10PointsStreaksEarn':
    '每日签到获得 10 积分，连续签到获得更多奖励',
  'dailyCheckinDemo.demoNotes': '演示模式说明',
  'dailyCheckinDemo.thisIsADemoVersionOfDailyCheckInTo':
    '这是签到功能的演示版本。要使用真实功能，请配置 Supabase 环境变量并运行数据库迁移。配置完成后，此演示版本将被正式版本自动替换。',
  'deletedChainCard.currentStreak': '当前连击',
  'deletedChainCard.totalCompletions': '总完成数',
  'deletedChainCard.deleted': '删除时间',
  'deletedChainCard.automaticallyDeletedAfter30Days': '30天后将自动永久删除',
  'deletedChainCard.restore': '恢复',
  'deletedChainCard.delete': '删除',
  'importExportModalView.dataManagement': '数据管理',
  'importExportModalView.dataManagementVariant2': '数据管理',
  'importExportModalView.export': '导出数据',
  'importExportModalView.import': '导入数据',
  'importExportModalView.useSystemFilePicker': '使用系统文件选择器',
  'importUnitsModal.copy': '复制模式',
  'importUnitsModal.move': '移动模式',
  'notificationToggle.systemNotifications': '系统通知',
  'notificationToggle.toggleSystemNotifications': '切换系统通知',
  'rsipView.rsipPolicyTree': '国策树',
  'rsipView.rsipProcessCollaboration':
    '每天给自己加一条小规则。做到了，它会逐步升级；没做到，它和挂在下面的规则一起移入国策库。',
  'rsipView.tree': '国策树',
  'rsipView.library': '国策库',
  'rsipView.runs': '轮次历史',
  'rsipView.insights': '高级分析',
  'rsip.rsipIntroCard.heading': '国策树怎么用',
  'rsip.rsipIntroCard.stepWrite':
    '写一条今天就能做到的具体规则，比如「22:30 后手机只留闹钟」。依赖别的规则才成立的，挂在那条下面。',
  'rsip.rsipIntroCard.stepKeep':
    '每天回来标记「做到了」。连续 7 天升为「稳定」，连续 21 天升为「内化」。',
  'rsip.rsipIntroCard.stepBreak':
    '没做到就记为违反：这条和挂在下面的规则一起移入国策库，可以从那里恢复、重新开始。',
  'rsip.rsipIntroCard.startFromTemplate': '从模板开始：',
  'ruleItem.pauseOnly': '仅暂停',
  'ruleItem.earlyCompletionOnly': '仅提前完成',
  'ruleItem.neverUsed': '从未使用',
  'ruleItem.today': '今天',
  'ruleItem.yesterday': '昨天',
  'ruleSelectionDialog.failedToSelectRule': '选择规则失败',
  'ruleSelectionDialog.ruleNameCleanNameAlreadyExists':
    'Rule name "{cleanName}" already exists',
  'ruleSelectionDialog.failedToCreateRule': '创建规则失败',
  'themeToggle.toggleTheme': '切换主题',
  'virtualizedChainList.taskChainsList': '任务链列表',
  'accountModal.accountModalStorageSection.dataMode': '数据模式',
  'accountModal.accountModalStorageSection.localModeWorksOfflineCloudModeEnablesSignInAnd':
    '本地模式离线可用；云端模式支持登录与多端同步',
  'accountModal.accountModalStorageSection.localMode': '本地模式',
  'accountModal.accountModalStorageSection.cloudMode': '云端模式',
  'accountModal.accountModalStorageSection.supabaseIsNotConfiguredSoOnlyLocalModeIs':
    '未检测到 Supabase 配置，当前仅支持本地模式。',
  'accountModal.accountModalUserContent.account': '当前账号',
  'accountModal.accountModalUserContent.created': '注册时间',
  'accountModal.accountModalUserContent.lastSignIn': '最后登录',
  'accountModal.accountModalUserContent.firstSignIn': '首次登录',
  'accountModal.accountModalUserContent.gamblingMode': '狂赌模式',
  'accountModal.accountModalUserContent.betPointsOnTasksForExtraRewards':
    '在任务上押注积分以获得额外奖励',
  'accountModal.accountModalUserContent.toggleGamblingMode': '切换狂赌模式',
  'accountModal.accountModalUserContent.enabledYouCanBetWhenStartingATask':
    '已启用 - 可在任务开始时进行押注',
  'accountModal.accountModalUserContent.disabledBettingIsUnavailable':
    '已禁用 - 无法进行任务押注',
  'accountModal.accountModalUserContent.dismissError': '关闭错误消息',
  'accountModal.accountModalUserContent.signOut': '退出登录',
  'accountModal.accountModalUserContent.signingOut': '正在退出...',
  'accountModal.useAccountModalController.failedToLoadUserInfoCheckTheConsoleFor':
    '获取用户信息失败，请重试（详情见控制台）',
  'accountModal.useAccountModalController.failedToLoadUserInfo':
    '获取用户信息失败',
  'accountModal.useAccountModalController.failedToLoadSettingsCheckTheConsoleForDetails':
    '获取设置失败，请重试（详情见控制台）',
  'accountModal.useAccountModalController.failedToLoadSettings': '获取设置失败',
  'accountModal.useAccountModalController.gamblingModeEnabled':
    'Gambling mode enabled',
  'accountModal.useAccountModalController.gamblingModeDisabled':
    'Gambling mode disabled',
  'accountModal.useAccountModalController.failedToUpdateSettingsCheckTheConsoleForDetails':
    '设置更新失败，请重试（详情见控制台）',
  'accountModal.useAccountModalController.signOutFailedCheckTheConsoleForDetailsThen':
    'Sign out failed. Check the console for details, then try again.',
  'accountModal.useAccountModalController.signOutFailedPleaseTryAgain':
    'Sign out failed. Please try again.',
  'auxiliaryJudgment.auxiliaryJudgmentActions.markAsFailed': '判定失败',
  'auxiliaryJudgment.auxiliaryJudgmentActions.allowPrecedent':
    '判定允许（下必为例）',
  'auxiliaryJudgment.auxiliaryJudgmentActions.thisBehaviorIsAllowedUnderAnExistingRule':
    '根据已有规则，此行为被允许',
  'auxiliaryJudgment.auxiliaryJudgmentActions.thisWillBeSavedAsANewExceptionFor':
    '此情况将永久添加到辅助链例外规则中',
  'auxiliaryJudgment.auxiliaryJudgmentActions.cancelContinueBooking':
    '取消 - 继续预约',
  'auxiliaryJudgment.auxiliaryJudgmentActions.currentBookingExceptions':
    '当前辅助链例外规则：',
  'auxiliaryJudgment.auxiliaryRuleChoice.useAnExistingException':
    '使用已有例外规则',
  'auxiliaryJudgment.auxiliaryRuleChoice.addANewException': '添加新例外规则',
  'auxiliaryJudgment.auxiliaryRuleChoice.chooseAnApplicableException':
    '选择适用的例外规则：',
  'auxiliaryJudgment.auxiliaryRuleChoice.thisBehaviorIsAllowedYouMayEndTheBooking':
    '此行为已被允许，可以直接结束预约',
  'auxiliaryJudgment.auxiliaryRuleChoice.describeWhatHappened':
    '请描述具体行为：',
  'auxiliaryJudgment.auxiliaryRuleChoice.eGForgotTheBookingGotInterruptedByAnUrgent':
    '例如：忘记了预约、被紧急事务打断、身体不适、临时有其他安排等',
  'auxiliaryJudgment.auxiliaryRuleChoice.thisRuleAlreadyExistsConsiderChoosingUseAn':
    '⚠️ 此规则已存在，建议选择“使用已有例外规则”',
  'bettingModal.bettingFormSections.chain': '任务链',
  'bettingModal.bettingFormSections.duration': '时长',
  'bettingModal.bettingFormSections.taskDurationMin': '{taskDuration} 分钟',
  'bettingModal.bettingFormSections.available': '可用积分',
  'bettingModal.bettingFormSections.betToday': '今日已押',
  'bettingModal.bettingFormSections.betAmount': '押注金额',
  'bettingModal.bettingFormSections.enterPointsToBet': '输入押注积分数',
  'bettingModal.bettingFormSections.quickBetAmountPoints':
    '快速押注 {amount} 积分',
  'bettingModal.bettingFormSections.betAllAvailablePointsPoints':
    '押注全部 {availablePoints} 积分',
  'bettingModal.bettingFormSections.all': '全部',
  'bettingModal.bettingFormSections.rules': '押注规则',
  'bettingModal.bettingFormSections.ifCompleted11PayoutDoubleReturn':
    '• 任务成功完成：获得 1:1 奖励（双倍回报）',
  'bettingModal.bettingFormSections.ifFailedLoseTheBet':
    '• 任务失败：损失押注积分',
  'bettingModal.bettingFormSections.onlyOneBetPerSession':
    '• 每个任务会话只能押注一次',
  'bettingModal.bettingFormSections.placingBet': '押注中...',
  'bettingModal.bettingFormSections.notEnoughPoints': '积分不足',
  'bettingModal.bettingFormSections.confirmBet': '确认押注',
  'bettingModal.bettingFormSections.cancelBet': '取消押注',
  'bettingModal.bettingFormSections.cancel': '取消',
  'bettingModal.bettingHeader.taskBet': '任务押注',
  'bettingModal.bettingStates.loadingBettingData': '加载押注数据...',
  'bettingModal.bettingStates.reloadData': '重新加载数据',
  'bettingModal.bettingStates.reload': '重新加载',
  'bettingModal.bettingStates.betPlaced': '押注成功！',
  'bettingModal.betPlacementRules.enterABetAmount': '请输入押注金额',
  'bettingModal.betPlacementRules.enterAValidBetAmount': '请输入有效的押注金额',
  'bettingModal.betPlacementRules.betAmountMustBeAnInteger':
    '押注金额必须是整数',
  'bettingModal.betPlacementRules.betAmountMustBeGreaterThan0':
    '押注金额必须大于 0',
  'bettingModal.betPlacementRules.notEnoughPointsAvailableAvailablePoints':
    '可用积分不足，当前可用：{availablePoints}',
  'bettingModal.betPlacementRules.exceedsMaxSingleBetSettingsMaxSingleBet':
    '超出单次押注限制：{settingsMaxSingleBet}',
  'bettingModal.betPlacementRules.exceedsDailyLimitSettingsDailyBetLimitUsedTodayTodayBetAmount':
    '超出每日押注限制：{settingsDailyBetLimit}（今日已用：{todayBetAmount}）',
  'bettingModal.useBetPlacementForm.bettingIsNotSupportedForTheCurrentStorage':
    '当前存储不支持押注功能',
  'bettingModal.useBetPlacementForm.betFailed': '押注失败',
  'bettingModal.useBetPlacementForm.betFailedCheckTheConsoleForDetailsThenTry':
    '押注失败，请重试（详情见控制台）',
  'bettingModal.useBettingModalData.failedToLoadDataCheckTheConsoleForDetails':
    '加载数据失败，请重试（详情见控制台）',
  'chainCard.chainCardView.viewDetailsChainName': '查看详情：{chainName}',
  'chainCard.chainCardView.moreOptions': '更多选项',
  'chainCard.chainCardView.deleteChain': '删除链条',
  'chainCard.chainCardView.signal': '预约信号: ',
  'chainCard.chainCardView.completeBeforeTimeRunsOut': '请在时间结束前完成: ',
  'chainCard.chainCardView.completeBooking': '完成预约',
  'chainCard.chainCardView.interruptAdjudicate': '中断/规则判定',
  'chainCard.chainCardView.start': '开始任务',
  'chainCard.chainCardView.schedule': '预约',
  'chainCard.chainCardMetrics.firstTime': '首次执行',
  'chainCard.chainCardMetrics.last': '上次：',
  'chainCard.chainCardMetrics.startFirstChain': '开始第一链',
  'chainCard.chainCardMetrics.mainStreak': '主链记录',
  'chainCard.chainCardMetrics.noBookingsYet': '尚无预约',
  'chainCard.chainCardMetrics.bookingStreak': '预约链记录',
  'chainCard.chainDeleteConfirmModal.deleteChain': 'Delete chain?',
  'chainCard.chainDeleteConfirmModal.areYouSureYouWantToDeleteTheChain':
    'Are you sure you want to delete the chain "',
  'chainCard.chainDeleteConfirmModal.label': '"?',
  'chainCard.chainDeleteConfirmModal.thisWillPermanentlyDelete':
    'This will permanently delete:',
  'chainCard.chainDeleteConfirmModal.mainChain': 'Main chain',
  'chainCard.chainDeleteConfirmModal.streak': 'Streak: ',
  'chainCard.chainDeleteConfirmModal.completions': 'Completions: ',
  'chainCard.chainDeleteConfirmModal.failures': 'Failures: ',
  'chainCard.chainDeleteConfirmModal.booking': 'Booking',
  'chainCard.chainDeleteConfirmModal.exceptions': 'Exceptions: ',
  'chainCard.chainDeleteConfirmModal.history': 'History',
  'chainCard.chainDeleteConfirmModal.successRate': 'Success rate: ',
  'chainCard.chainDeleteConfirmModal.rules': 'Rules',
  'chainCard.chainDeleteConfirmModal.bookingExceptions': 'Booking exceptions: ',
  'chainCard.chainDeleteConfirmModal.allSettings': 'All settings',
  'chainCard.chainDeleteConfirmModal.cancel': 'Cancel',
  'chainCard.chainDeleteConfirmModal.delete': 'Delete',
  'chainCard.useChainCard.minutesMin': '{minutes}分钟',
  'chainDetail.chainDetailDescription.taskDescription': '任务描述',
  'chainDetail.chainDetailExceptions.ruleHandbook': '规则手册',
  'chainDetail.chainDetailExceptions.ruleHandbookVariant2': '规则手册',
  'chainDetail.chainDetailExceptions.mainChainExceptions': '主链例外规则：',
  'chainDetail.chainDetailExceptions.bookingExceptions': '预约链例外规则：',
  'chainDetail.chainDetailHeader.chainDetails': '链条详情',
  'chainDetail.chainDetailHeader.edit': '编辑链条',
  'chainDetail.chainDetailHistory.noCompletionRecordsYet': '还没有完成记录',
  'chainDetail.chainDetailHistory.noCompletionRecordsYetVariant2': '暂无记录',
  'chainDetail.chainDetailHistory.completed': '任务完成',
  'chainDetail.chainDetailHistory.failed': '任务失败',
  'chainDetail.chainDetailHistory.notes': '备注',
  'chainDetail.chainDetailHistory.recentHistory': '最近记录',
  'chainDetail.chainDetailHistory.recentHistoryVariant2': '最近记录',
  'chainDetail.chainDetailStats.mainStreak': '主链当前记录',
  'chainDetail.chainDetailStats.bookingStreak': '预约链当前记录',
  'chainDetail.chainDetailStats.trigger': '触发动作',
  'chainDetail.chainDetailStats.duration': '任务时长',
  'chainDetail.chainDetailStats.totalCompletions': '总完成次数',
  'chainDetail.chainDetailStats.failures': '失败次数',
  'chainDetail.chainDetailStats.bookingFailures': '预约链失败',
  'chainDetail.chainDetailStats.bookingSignal': '预约信号',
  'chainDetail.chainDetailStats.bookingDuration': '预约时长',
  'chainDetail.chainDetailStats.bookingCompletionTrigger': '预约完成条件',
  'chainDetail.chainDetailStats.successRate': '成功率',
  'chainDetail.deleteConfirmModal.theChainWillMoveToTheRecycleBinThese':
    '链条将移入回收箱，以下数据将保留，30 天内可恢复：',
  'chainDetail.deleteConfirmModal.mainChain': '主链数据',
  'chainDetail.deleteConfirmModal.streak': '记录: ',
  'chainDetail.deleteConfirmModal.completions': '完成: ',
  'chainDetail.deleteConfirmModal.failures': '失败: ',
  'chainDetail.deleteConfirmModal.booking': '预约链数据',
  'chainDetail.deleteConfirmModal.exceptions': '例外: ',
  'chainDetail.deleteConfirmModal.history': '历史记录',
  'chainDetail.deleteConfirmModal.records': '记录: ',
  'chainDetail.deleteConfirmModal.successRate': '成功率: ',
  'chainDetail.deleteConfirmModal.timeStats': '时间统计',
  'chainDetail.deleteConfirmModal.rules': '规则设置',
  'chainDetail.deleteConfirmModal.bookingExceptions': '预约例外: ',
  'chainDetail.deleteConfirmModal.allSettings': '所有配置',
  'chainDetail.deleteConfirmModal.deleteChain': '确认删除链条',
  'chainDetail.deleteConfirmModal.areYouSureYouWantToDeleteTheChain':
    '你确定要删除链条 "',
  'chainDetail.deleteConfirmModal.label': '" 吗？',
  'chainDetail.deleteConfirmModal.delete': '确认删除',
  'chainEditor.chainEditorActions.createCopy': '创建副本',
  'chainEditor.chainEditorActions.saveChanges': '保存更改',
  'chainEditor.chainEditorActions.createChain': '创建链条',
  'chainEditor.chainEditorActions.saveAsCopy': '另存为副本',
  'chainEditor.chainEditorView.rsipIntegration': 'RSIP 流程联动',
  'chainEditor.chainEditorView.taskSideRsipLinks': '联动的国策',
  'chainEditor.chainEditorView.configureLinksForThisTaskDirectlyInTheEditor':
    '把这个任务和国策树里的国策联动起来，比如完成任务时把某条国策记为做到。',
  'chainEditor.chainEditorView.saveThisTaskFirstThenConfigureRsipLinksHere':
    '请先保存任务，再在这里配置 RSIP 联动。',
  'chainEditor.auxiliaryChainSettingsSection.auxiliaryBooking': '辅助链设置',
  'chainEditor.auxiliaryChainSettingsSection.configureBookingAndCompletionConditions':
    '配置预约和完成条件',
  'chainEditor.auxiliaryChainSettingsSection.bookingSignal': '预约信号',
  'chainEditor.auxiliaryChainSettingsSection.chooseABookingSignal':
    '选择预约信号',
  'chainEditor.auxiliaryChainSettingsSection.enterYourCustomBookingSignal':
    '输入你的自定义预约信号',
  'chainEditor.auxiliaryChainSettingsSection.bookingDuration': '预约时长',
  'chainEditor.auxiliaryChainSettingsSection.presetMin': '{preset}分钟',
  'chainEditor.auxiliaryChainSettingsSection.customDuration': '自定义时长',
  'chainEditor.auxiliaryChainSettingsSection.customBookingDuration':
    '自定义预约时长',
  'chainEditor.auxiliaryChainSettingsSection.setHowLongTheBookingPhaseLasts':
    '设置预约阶段的持续时间',
  'chainEditor.auxiliaryChainSettingsSection.min': '分钟',
  'chainEditor.auxiliaryChainSettingsSection.nextValueMin': '{nextValue}分钟',
  'chainEditor.auxiliaryChainSettingsSection.bookingCompletionCondition':
    '预约完成条件',
  'chainEditor.auxiliaryChainSettingsSection.completionCondition': '完成条件',
  'chainEditor.auxiliaryChainSettingsSection.eGOpenYourIdeSitAtYourDesk':
    '例如：打开编程软件、坐到书房书桌前',
  'chainEditor.auxiliaryChainSettingsSection.note': '说明',
  'chainEditor.auxiliaryChainSettingsSection.thisIsTheActionYouMustCompleteDuringBookingUsually':
    '这是你在预约时间内必须完成的动作，通常就是主链的“神圣座位”触发器。',
  'chainEditor.basicInfoSection.basicInfo': '基础信息',
  'chainEditor.basicInfoSection.setTheBasicDetailsOfThisChain':
    '设置链条的基本信息',
  'chainEditor.basicInfoSection.chainName': '链名称',
  'chainEditor.basicInfoSection.giveYourChainAClearAndRecognizableName':
    '为您的链条起一个清晰易懂的名称',
  'chainEditor.basicInfoSection.eGLearnPythonWorkout30MinutesDistractionFreeWriting':
    '例如：学习 Python、健身 30 分钟、无干扰写作',
  'chainEditor.basicInfoSection.groupMembership': '任务群归属',
  'chainEditor.basicInfoSection.thisTaskCurrentlyBelongsToAGroup':
    '当前属于一个任务群',
  'chainEditor.basicInfoSection.duplicateThisTaskAndRemoveItFromTheGroup':
    '复制此任务并移出任务群（原任务保留）',
  'chainEditor.basicInfoSection.copyOut': '复制出群',
  'chainEditor.basicInfoSection.removeThisTaskFromTheGroup':
    '将此任务移出任务群',
  'chainEditor.basicInfoSection.remove': '移出',
  'chainEditor.mainChainSettingsSection.mainChain': '主链设置',
  'chainEditor.mainChainSettingsSection.configureTheMainTaskExecutionSettings':
    '配置主要任务的执行参数',
  'chainEditor.mainChainSettings.minimumDurationSettings.whenEnabledThisTaskWillNotCountDownIn':
    '开启后，本任务不会倒计时，你可以在专注模式中自行点击“完成任务”结束。',
  'chainEditor.mainChainSettings.minimumDurationSettings.minimumDuration':
    '最小时长',
  'chainEditor.mainChainSettings.minimumDurationSettings.formMinimumDurationMin':
    '{formMinimumDuration}分钟',
  'chainEditor.mainChainSettings.minimumDurationSettings.notSet': '未设置',
  'chainEditor.mainChainSettings.minimumDurationSettings.customMinutes':
    '自定义分钟数',
  'chainEditor.mainChainSettings.minimumDurationSettings.clear': '不设置',
  'chainEditor.mainChainSettings.minimumDurationSettings.onceTheMinimumIsReachedYouCanCompleteEarly':
    '设置最小时长后，达到时间后会出现提前完成按钮。',
  'chainEditor.mainChainSettings.sacredSeatSettings.sacredSeat': '神圣座位',
  'chainEditor.mainChainSettings.sacredSeatSettings.chooseAClearSignalThatStartsThisTask':
    '选择开始这项任务的明确信号',
  'chainEditor.mainChainSettings.sacredSeatSettings.chooseATrigger':
    '选择触发动作',
  'chainEditor.mainChainSettings.sacredSeatSettings.enterYourCustomTrigger':
    '输入你的自定义触发动作',
  'chainEditor.mainChainSettings.taskDurationSettings.taskDuration': '任务时长',
  'chainEditor.mainChainSettings.taskDurationSettings.setAPracticalTimeBoundary':
    '设置一个可执行的时间边界',
  'chainEditor.mainChainSettings.taskDurationSettings.noTimer': '无时长任务',
  'chainEditor.mainChainSettings.taskDurationSettings.dragTheSliderOrUseKeyboardInputToSet':
    '拖动滑块或使用键盘输入设置任务时长',
  'chainEditor.mainChainSettings.taskDurationSettings.valueMin': '{value}分钟',
  'dailyCheckin.dailyCheckinShared.totalPoints': '总积分',
  'dailyCheckin.dailyCheckinShared.streak': '连续天数',
  'dailyCheckin.dailyCheckinShared.totalCheckIns': '总签到',
  'dailyCheckin.dailyCheckinShared.checkedInToday': '今天已签到',
  'dailyCheckin.dailyCheckinShared.comeBackTomorrowForMorePoints':
    '明天再来获取更多积分吧！',
  'dashboard.dashboardChainsSection.yourTaskChains': '你的任务链',
  'dashboard.dashboardChainsSection.chooseWhatYouWantToMoveForwardNow':
    '选择当前要推进的任务',
  'dashboard.dashboardChainsSection.newChain': '新建链',
  'dashboard.dashboardChainsSection.newGroup': '新建任务群',
  'dashboard.dashboardChainsSection.recycleBin': '回收箱',
  'dashboard.dashboardChainsSection.data': '数据管理',
  'dashboard.dashboardChainsSection.rsipTree': '国策树',
  'dashboard.dashboardEmptyState.createYourFirstChain': '创建你的第一条链',
  'dashboard.dashboardEmptyState.aChainRepresentsATaskYouWantToKeep':
    '链代表你想要持续做的任务。每次成功完成，你的记录就会增长一点。',
  'dashboard.dashboardEmptyState.createChain': '创建第一条链',
  'dashboard.dashboardHero.ctdpProtocol': 'CTDP 协议',
  'dashboard.dashboardRecommendSection.streakAtRisk': '条纹快断了！',
  'dashboard.dashboardRecommendSection.keepTheStreak': '保持势头',
  'dashboard.dashboardRecommendSection.newChain': '新任务',
  'dashboard.dashboardRecommendSection.todaySPicks': '今日推荐',
  'dashboard.dashboardRecommendSection.todaySPicksVariant2': '今日推荐先做',
  'dashboard.dashboardView.chooseYourDataMode': '选择你的数据模式',
  'dashboard.dashboardView.localModeIsTheDefaultYouCanAlsoConnect':
    '默认是本地模式。你也可以连接 Supabase 开启登录与多端同步。',
  'dashboard.dashboardView.continueWithLocalMode': '继续本地模式',
  'dashboard.dashboardView.connectCloudSync': '连接云端同步',
  'focusMode.focusModeControls.pause': '暂停',
  'focusMode.focusModeControls.complete': '完成任务',
  'focusMode.focusModeControls.completeEarly': '提前完成',
  'focusMode.focusModeControls.pausedAutoResumeInResumeCountdownMinutesMResumeCountdownSecondsS':
    '已暂停，将于 {resumeCountdownMinutes}分{resumeCountdownSeconds}秒 内自动继续',
  'focusMode.focusModeControls.pausedForElapsedPauseTimeMinutesMElapsedPauseTimeSecondsS':
    '已暂停 {elapsedPauseTimeMinutes}分{elapsedPauseTimeSeconds}秒',
  'focusMode.focusModeControls.resume': '继续',
  'focusMode.focusModeControls.cancelAutoResume': '取消自动继续',
  'focusMode.focusModeView.holdToInterrupt': '长按中断',
  'focusMode.focusSessionHeader.exitFullscreen': '退出全屏',
  'focusMode.focusSessionHeader.enterFullscreen': '进入全屏',
  'focusMode.focusSessionHeader.exitFullscreenEsc': '退出全屏 (ESC)',
  'focusMode.focusSessionHeader.enterFullscreenF11': '进入全屏 (F11)',
  'focusMode.focusTimerPanel.elapsed': '已用时 ',
  'focusMode.focusTimerPanel.elapsedWholeMinutesMinSessionDurationMin':
    '{elapsedWholeMinutes}分钟 / {sessionDuration}分钟',
  'focusMode.focusTimerPanel.needMinimumCountdownMinutesMMinimumCountdownSecondsSToReachTheMinimum':
    '还需 {minimumCountdownMinutes}分{minimumCountdownSeconds}秒 达到最小时长',
  'focusMode.focusTimerPanel.minimumDurationReachedChainMinimumDurationMinYouCanComplete':
    '已达到最小时长 {chainMinimumDuration} 分钟，可以完成任务',
  'focusMode.interruptConfirmDialog.interruptTask': '确认中断任务',
  'focusMode.interruptConfirmDialog.interruptingWillFailTheTaskAndResetYourMain':
    '中断任务将导致任务失败，主链记录将清空为零。你确定要中断当前任务吗？',
  'focusMode.interruptConfirmDialog.interrupt': '确认中断',
  'focusMode.useExceptionRuleFlow.cancelled': '操作已取消',
  'focusMode.useExceptionRuleFlow.youCanContinueTheTaskOrChooseAnotherAction':
    '您可以继续任务或重新选择操作',
  'focusMode.useExceptionRuleOperations.unknownError': '未知错误',
  'focusMode.useExceptionRuleOperations.invalidRule': '规则对象无效',
  'focusMode.useExceptionRuleOperations.appliedRuleRuleNameToPauseTheTask':
    '已使用规则 "{ruleName}" 暂停任务',
  'focusMode.useExceptionRuleOperations.appliedRuleRuleNameToCompleteTheTask':
    '已使用规则 "{ruleName}" 提前完成任务',
  'focusMode.useExceptionRuleOperations.success': '操作成功',
  'focusMode.useExceptionRuleOperations.ruleNameCannotBeEmpty':
    '规则名称不能为空',
  'focusMode.useExceptionRuleOperations.ruleCreated': '规则创建成功',
  'focusMode.useExceptionRuleOperations.ruleResultRuleNameHasBeenCreatedAndApplied':
    '规则 "{resultRuleName}" 已创建并应用',
  'focusMode.useExceptionRuleOperations.notes': '注意事项',
  'groupCard.groupCard.viewDetailsGroupName': '查看详情：{groupName}',
  'groupCard.groupCard.deleteGroup': '删除任务群',
  'groupCard.groupCardActions.startNext': '开始下一个',
  'groupCard.groupCardSummary.progress': '任务进度',
  'groupCard.groupCardSummary.tasks': '子任务数',
  'groupCard.groupCardSummary.groupStreak': '群组记录',
  'groupCard.groupDeleteConfirmDialog.deleteGroup': 'Delete group?',
  'groupCard.groupDeleteConfirmDialog.areYouSureYouWantToDeleteTheGroup':
    'Are you sure you want to delete the group "',
  'groupCard.groupDeleteConfirmDialog.thisWillDeleteTheEntireGroupAndAllChild':
    'This will delete the entire group and all child tasks:',
  'groupView.groupOverview.groupOverview': '任务群概览',
  'groupView.groupOverview.groupChildrenCountUnits':
    '{groupChildrenCount} 个单元',
  'groupView.groupOverview.completed': '已完成',
  'groupView.groupOverview.timeExpired': '任务群已超时',
  'groupView.groupOverview.timeLimit': '时间限制',
  'groupView.groupOverview.thisGroupHasExpiredProgressWillBeClearedPlease':
    '任务群已超时，进度将被清空。请重新开始任务群。',
  'groupView.groupUnitList.units': '任务单元',
  'groupView.groupUnitList.nextUp': '下一个待执行：',
  'groupView.groupUnitList.thisGroupHasNoUnitsYet': '此任务群还没有子单元',
  'groupView.groupUnitList.addYourFirstUnit': '添加第一个单元',
  'groupView.groupViewHeader.cycles': '轮',
  'groupView.groupViewHeader.addUnit': '添加单元',
  'groupView.groupViewHeader.importUnits': '导入单元',
  'groupView.groupViewHeader.editGroup': '编辑任务群',
  'groupView.groupViewHeader.startNewCycle': '开始新一轮',
  'groupView.repeatCountModal.setRepeatCount': '设置重复次数',
  'groupView.repeatCountModal.repeatCount199': '重复次数 (1-99)',
  'groupView.repeatCountModal.setHowManyTimesThisUnitMustBeRepeated':
    '设置该任务单元在任务群中需要重复执行的次数',
  'groupView.repeatCountModal.decrease': '减少重复次数',
  'groupView.repeatCountModal.increase': '增加重复次数',
  'groupView.repeatCountModal.save': '确认设置',
  'groupView.unitCard.viewTaskUnitName': '查看任务：{unitName}',
  'groupView.unitCard.next': '下一个',
  'groupView.unitCard.completions': '完成次数',
  'groupView.unitCard.bookings': '预约次数',
  'groupView.unitCard.moveUp': '上移',
  'groupView.unitCard.moveDown': '下移',
  'groupView.unitCard.editUnit': '编辑单元',
  'groupView.unitCard.deleteUnit': '删除单元',
  'groupView.unitCard.start': '开始',
  'groupView.unitCard.setRepeatCountCurrentCurrentRepeatCount':
    '设置重复次数 (当前: {currentRepeatCount})',
  'importExportModal.exportTab.exportYourData': '导出全部数据',
  'importExportModal.exportTab.exportSavesAllYourCurrentDataIncludingChainsStats':
    '导出功能将保存您当前的所有数据，包括任务链配置、统计数据、国策树扩展数据、宠物状态和例外规则。',
  'importExportModal.exportTab.chainConfigStats': '任务链配置与统计',
  'importExportModal.exportTab.completionHistory': '完成历史记录',
  'importExportModal.exportTab.fullRsipDataset': '国策树（RSIP）完整数据',
  'importExportModal.exportTab.petState': '宠物状态',
  'importExportModal.exportTab.exceptionRules': '例外规则配置',
  'importExportModal.exportTab.exportAsJson': '导出为 JSON 文件',
  'importExportModal.exportTab.exportFailed':
    '导出失败，没有保存任何文件，请重试。',
  'importExportModal.importFields.importData': '导入任务链数据',
  'importExportModal.importFields.importAddsNewDataToYourSystemIncludingChains':
    '导入功能将添加新的数据到您的系统中，包括任务链、国策树扩展数据、宠物状态和例外规则。导入的链条将生成新的ID，不会覆盖现有数据。',
  'importExportModal.importFields.chainsNewIds': '任务链数据（生成新ID）',
  'importExportModal.importFields.rsipNodesExtendedRecords':
    '国策树节点与扩展记录',
  'importExportModal.importFields.petStateOverwriteOnImport':
    '宠物状态（覆盖导入）',
  'importExportModal.importFields.exceptionRulesSkipDuplicates':
    '例外规则（跳过重复）',
  'importExportModal.importFields.makeSureTheJsonFileWasExportedFromMomentum':
    '请确保导入的是从 Momentum 导出的有效 JSON 文件',
  'importExportModal.importFields.chooseAFile': '选择文件导入',
  'importExportModal.importFields.chooseAFileToImport': '选择要导入的文件',
  'importExportModal.importFields.orPasteJsonManually': '或手动粘贴 JSON 数据',
  'importExportModal.importFields.pasteTheJsonExportedFromMomentum':
    '粘贴从 Momentum 导出的 JSON 数据...',
  'importExportModal.importFields.jsonData': 'JSON 数据',
  'importExportModal.importFields.preserveStatisticsStreaksCompletionsEtc':
    '保留统计数据（连击数、完成次数等）',
  'importExportModal.importFields.preserveStatistics': '保留统计数据',
  'importExportModal.importFields.preserveOriginalTimestampsCreatedAtCompletedAtEtc':
    '保留原始时间戳（创建时间、完成时间等）',
  'importExportModal.importFields.preserveOriginalTimestamps': '保留原始时间戳',
  'importExportModal.importFields.importCompletionHistory': '导入完成历史记录',
  'importExportModal.importFields.importOptions': '导入选项',
  'importExportModal.importFields.safeImport': '安全导入机制',
  'importExportModal.importFields.importedDataIsAutomaticallyAssociatedWithYourAccount':
    '• 所有导入数据将自动归属到您的账户',
  'importExportModal.importFields.idConflictsAreResolvedAutomaticallyWithNewUnique':
    '• ID 冲突将自动解决，生成新的唯一标识',
  'importExportModal.importFields.importSessionsExpireAutomaticallyAfter30Minutes':
    '• 导入会话 30 分钟后自动过期',
  'importExportModal.importStatusControls.verifyingYourAccount':
    '正在验证用户身份...',
  'importExportModal.importStatusControls.creatingASafeImportSession':
    '正在创建安全导入会话...',
  'importExportModal.importStatusControls.importingDataSafely':
    '正在安全导入数据，请稍候...',
  'importExportModal.importStatusControls.importSuccessfulTheChainsHaveBeenAdded':
    '导入成功！任务链已添加到您的系统中。',
  'importExportModal.importStatusControls.importFailed': '导入失败',
  'importExportModal.importStatusControls.verifying': '验证身份中...',
  'importExportModal.importStatusControls.creatingSession': '创建会话中...',
  'importExportModal.importStatusControls.importing': '安全导入中...',
  'importExportModal.importStatusControls.importData': '安全导入数据',
  'importExportModal.importStatusControls.importDataVariant2': '导入数据',
  'importExportModal.useImportWorkflow.invalidImportFormatPleaseMakeSureYouUploadedA':
    '导入数据格式错误：请确保上传的是有效的JSON格式文件。',
  'importExportModal.useImportWorkflow.importFailedUnknownError':
    '导入失败：未知错误',
  'importExportModal.useImportWorkflow.authenticationFailedPleaseMakeSureYouAreSignedIn':
    '用户身份验证失败：请确保您已正确登录，然后重试导入操作。',
  'importExportModal.useImportWorkflow.invalidImportFormatNoValidChainsFoundPleaseMake':
    '导入数据格式错误：文件中未找到有效的链条数据。请确保文件是从Momentum导出的有效数据。',
  'importExportModal.useImportWorkflow.importFailedDetail':
    '导入失败：{detail}',
  'importExportModal.useImportWorkflow.importFailedCheckTheConsoleForDetailsThenTry':
    '导入失败，请重试（详情见控制台）',
  'importExportModal.useImportWorkflow.authenticationFailedPleaseMakeSureYouAreSignedInVariant2':
    '用户身份验证失败。请确保您已正确登录，然后重试导入操作。',
  'importUnitsModal.importUnitOption.selectUnitUnitName':
    '选择任务单元：{unitName}',
  'importUnitsModal.importUnitsModalView.importUnits': '导入任务单元',
  'importUnitsModal.importUnitsModalView.selectUnitsToCopyOrMoveIntoThisGroup':
    '选择要复制或移动到任务群的单元',
  'importUnitsModal.importUnitsModalView.importMode': '导入模式',
  'importUnitsModal.importUnitsModalView.createACopyInTheGroupKeepTheOriginal':
    '创建副本加入任务群，原单元保持独立',
  'importUnitsModal.importUnitsModalView.moveTheUnitIntoTheGroupItWillNo':
    '将单元移入任务群，不再独立显示',
  'importUnitsModal.importUnitsModalView.searchUnits': '搜索任务单元',
  'importUnitsModal.importUnitsModalView.searchUnitsVariant2':
    '搜索任务单元...',
  'importUnitsModal.importUnitsModalView.noImportableUnitsFound':
    '没有找到可导入的任务单元',
  'importUnitsModal.importUnitsModalView.tryAdjustingYourSearch':
    '尝试调整搜索条件',
  'importUnitsModal.importUnitsModalView.allUnitsAreAlreadyInAGroup':
    '所有单元都已在任务群中',
  'importUnitsModal.importUnitsModalView.import': '导入',
  'mobile.mobileBottomNav.home': '首页',
  'mobile.mobileBottomNav.focus': '专注',
  'mobile.mobileBottomNav.rsip': 'RSIP',
  'mobile.mobileBottomNav.bottomNavigation': '底部导航',
  'pet.petCreationDialog.pleaseEnterAPetName': '请输入宠物名称',
  'pet.petCreationDialog.nameCannotExceed20Characters': '名称不能超过20个字符',
  'pet.petCreationDialog.adoptYourPet': '领养你的宠物',
  'pet.petCreationDialog.giveYourNewCompanionAName': '给你的新伙伴起个名字吧！',
  'pet.petCreationDialog.petName': '宠物名称...',
  'pet.petCreationDialog.petNameVariant2': '宠物名称',
  'pet.petCreationDialog.maybeLater': '稍后再说',
  'pet.petCreationDialog.adopt': '领养',
  'pet.petCreationDialog.completeTasksToFeedYourPetAndHelpIt':
    '完成任务可以喂养宠物，让它成长进化！',
  'pet.widget.petWidget.adoptAPet': '领养宠物',
  'pet.widget.petWidget.adoptAPetVariant2': '领养一只宠物',
  'pet.widget.petWidget.nameYourNewCompanion': '给新伙伴起个名字',
  'pet.widget.petWidget.expandPet': '展开宠物',
  'pet.widget.petWidget.dragToMovePet': '拖拽移动宠物',
  'pet.widget.petWidget.dragToMove': '拖拽移动',
  'pet.widget.petWidget.minimize': '最小化',
  'pet.widget.petWidget.feed': '喂食',
  'pet.widget.petWidget.feeding': '喂食中...',
  'pet.widget.usePetWidgetController.fedFullnessResultHungerReduced':
    '喂食成功！饱食度+{resultHungerReduced}',
  'pet.widget.usePetWidgetController.petIsAlreadyFull': '宠物已经吃饱啦~',
  'pet.widget.usePetWidgetController.welcomeName': '欢迎 {name} 加入！',
  'recycleBinModal.bulkActionsBar.clearSelection': '取消全选',
  'recycleBinModal.bulkActionsBar.selectAll': '全选',
  'recycleBinModal.bulkActionsBar.restoreSelected': '批量恢复',
  'recycleBinModal.bulkActionsBar.deletePermanently': '永久删除',
  'recycleBinModal.confirmDialog.confirmRestore': '确认恢复',
  'recycleBinModal.confirmDialog.confirmPermanentDeletion': '确认永久删除',
  'recycleBinModal.confirmDialog.restoreTheFollowingShowConfirmDialogChainIdsCountChainSShowConfirmDialogChainNames':
    '确定要恢复以下 {showConfirmDialogChainIdsCount} 个链条吗？\n\n{showConfirmDialogChainNames}',
  'recycleBinModal.confirmDialog.permanentlyDeleteTheFollowingShowConfirmDialogChainIdsCountChainSShowConfirmDialogChainNamesThis':
    '确定要永久删除以下 {showConfirmDialogChainIdsCount} 个链条吗？\n\n{showConfirmDialogChainNames}\n\n⚠️ 此操作无法撤销，所有数据将被永久删除！',
  'recycleBinModal.emptyState.recycleBinIsEmpty': '回收箱为空',
  'recycleBinModal.emptyState.deletedChainsAppearHereYouCanRestoreThemOr':
    '删除的链条会出现在这里，你可以选择恢复或永久删除它们。',
  'recycleBinModal.loadingState.loading': '正在加载…',
  'recycleBinModal.operations.restoredChainIdsCountChainSTookDurationMs':
    '成功恢复 {chainIdsCount} 个链条（耗时 {duration}ms）',
  'recycleBinModal.operations.restoreFailedSafeDetail':
    '恢复失败: {safeDetail}',
  'recycleBinModal.operations.restoreFailedCheckTheConsoleForDetailsThenTry':
    '恢复失败，请重试（详情见控制台）',
  'recycleBinModal.operations.someChainsMayNotHaveBeenRestoredPleaseCheck':
    '部分链条恢复可能失败，请检查主界面确认结果。如有问题请刷新页面。',
  'recycleBinModal.operations.permanentlyDeletedChainIdsCountChainSTookDurationMs':
    '成功永久删除 {chainIdsCount} 个链条（耗时 {duration}ms）',
  'recycleBinModal.operations.permanentDeleteFailedSafeDetail':
    '永久删除失败: {safeDetail}',
  'recycleBinModal.operations.permanentDeleteFailedCheckTheConsoleForDetailsThen':
    '永久删除失败，请重试（详情见控制台）',
  'recycleBinModal.timeFormat.justNow': '刚刚',
  'recycleBinModal.useRecycleBinModal.failedToLoadRecycleBinPleaseTryAgain':
    '加载回收箱失败，请重试',
  'recycleBinModal.useRecycleBinModal.operationFailedSafeDetail':
    '操作失败: {safeDetail}',
  'recycleBinModal.useRecycleBinModal.operationFailedCheckTheConsoleForDetailsThenTry':
    '操作失败，请重试（详情见控制台）',
  'rsip.rsipCanvasView.stopTimer': '停止计时',
  'rsip.rsipCanvasView.stopTheTimer': '确定要停止计时吗？',
  'rsip.rsipCanvasView.stop': '停止',
  'rsip.rsipControls.zoomIn': '放大',
  'rsip.rsipControls.zoomOut': '缩小',
  'rsip.rsipControls.fitToContent': '适应内容',
  'rsip.rsipFilters.filterByType': '按类型筛选：',
  'rsip.rsipFilters.clear': '清除',
  'rsip.rsipForm.parentOptionalEmptyNewBranch': '挂在哪条国策下（可不选）',
  'rsip.rsipForm.noParentCreateNewRoot': '不挂，放在顶层',
  'rsip.rsipForm.policyTitle': '国策标题',
  'rsip.rsipForm.eGStartShoweringWithin15MinutesOfGettingHome':
    '例如：进门5分钟内开始洗澡',
  'rsip.rsipForm.rule': '精准规则',
  'rsip.rsipForm.eGStartA15MinuteTimerWhenHomeEnterThe':
    '例如：回家即启动15分钟计时，计时内进浴室',
  'rsip.rsipForm.enableTimer': '启用计时',
  'rsip.rsipForm.timerMinutes': '计时分钟数',
  'rsip.rsipForm.nodeType': '类型',
  'rsip.rsipForm.policyGroup': '所属国策组',
  'rsip.rsipForm.noGroup': '不分组',
  'rsip.rsipForm.newGroup': '新建组',
  'rsip.rsipForm.passivePolicy': '被动国策',
  'rsip.rsipForm.moreSettings': '更多设置：计时、被动、类型、分组',
  'rsip.rsipForm.summaryTimer': '计时 {minutes} 分钟',
  'rsip.rsipForm.timerHint':
    '在卡片上加一个计时按钮，适合「回家 15 分钟内……」这类规则。',
  'rsip.rsipForm.passiveHint':
    '靠环境自动做到、不用每天刻意坚持的规则，比如「手机 22:30 自动勿扰」。',
  'rsip.rsipForm.typeHint': '只影响图标和颜色，可以用来筛选国策树。',
  'rsip.rsipForm.groupHint':
    '可不选。同组国策共用违反次数，超过后整组移入国策库。',
  'rsip.rsipForm.groupOption': '{title}（还可违反 {remaining} 次）',
  'rsip.rsipForm.multiplePerDayIsEnabledYouCanAddMore':
    '自由模式：可以继续新增。',
  'rsip.rsipForm.addAtMostOnePolicyPerDay': '严格模式：每天最多新增一条。',
  'rsip.rsipForm.youCanAddToday': '今天还可以加一条。',
  'rsip.rsipForm.alreadyAddedTodayTryAgainTomorrow':
    '今天已经加过了，明天再来。',
  'rsip.rsipForm.addPolicy': '新增国策',
  'rsip.rsipinsightsPanel.nA': '—',
  'rsip.rsipinsightsPanel.up': '上升',
  'rsip.rsipinsightsPanel.down': '下降',
  'rsip.rsipinsightsPanel.flat': '持平',
  'rsip.rsipinsightsPanel.insufficientData': '数据不足',
  'rsip.rsipinsightsPanel.high': '高',
  'rsip.rsipinsightsPanel.medium': '中',
  'rsip.rsipinsightsPanel.low': '低',
  'rsip.rsipinsightsPanel.activePolicies': '树上的国策',
  'rsip.rsipinsightsPanel.14dSuccessRate': '近 14 天做到率',
  'rsip.rsipinsightsPanel.successCounts': '做到 {kept} 次 · 违反 {broken} 次',
  'rsip.rsipinsightsPanel.noRecords': '近 14 天还没有记录',
  'rsip.rsipinsightsPanel.passiveCoverage': '被动国策占比',
  'rsip.rsipinsightsPanel.reinforcementCoverage': '有强化层的国策占比',
  'rsip.rsipinsightsPanel.maxNodeTrend': '每轮国策数的变化',
  'rsip.rsipinsightsPanel.runDurationTrend': '每轮持续天数的变化',
  'rsip.rsipinsightsPanel.collapsesIn14Days': '近 14 天结束的轮数',
  'rsip.rsipinsightsPanel.ruralFirstCandidateQueue': '适合先稳住的国策',
  'rsip.rsipinsightsPanel.ruralFirstExplain':
    '违反了损失小、又很少违反的国策。先把它们稳住，再去挑战难的（「农村包围城市」）。',
  'rsip.rsipinsightsPanel.noLowCostCandidatesDetectedYet':
    '暂时还没有，继续每天标记就会出现。',
  'rsip.rsipinsightsPanel.recommendationAssistant': '建议',
  'rsip.rsipinsightsPanel.noRecommendationYetContinueExecutionToCollectMoreSignal':
    '暂时没有建议，继续每天标记后会出现。',
  'rsip.rsipNodeCard.cancelReparent': '取消移动',
  'rsip.rsipNodeCard.changeParent': '移到其他国策下',
  'rsip.rsipNodeCard.edit': '编辑',
  'rsip.rsipNodeCard.editHint': '修改内容、计时或类型；建错了也可以在这里删除',
  'rsip.rsipNodeCard.violate': '违反',
  'rsip.rsipNodeCard.violateHint':
    '没做到：记为违反（这条及下面的分支移入国策库）',
  'rsip.rsipNodeCard.daysToNext': '再 {days} 天升级',
  'rsip.rsipNodeCard.kept': '做到了',
  'rsip.rsipNodeCard.keptHint': '记下今天做到了这条',
  'rsip.rsipNodeCard.keptToday': '今天已做到',
  'rsip.rsipNodeCard.violatedToday': '今天已违反',
  'rsip.rsipTodayList.heading': '今天的国策',
  'rsip.rsipTodayList.summary': '还有 {pending} 条没标记 · 已做到 {kept} 条',
  'rsip.rsipTodayList.allDone': '今天的国策都标记完了，明天再来。',
  'rsip.rsipTodayList.kept': '今天做到了',
  'rsip.rsipTodayList.violationAbsorbed':
    '有 {level} 层强化：违反只扣 1 层，国策保留。',
  'rsip.rsipTodayList.violationRemovesBranch':
    '违反会移除这条和另外 {count} 条国策。',
  'rsip.rsipTodayList.violationRemovesOne': '违反会移除这条国策。',
  'rsip.rsipTodayList.reinforce': '强化 +1',
  'rsip.rsipTodayList.reinforcementHint':
    '强化层：违反时先扣一层强化，国策不会被移除。',
  'rsip.rsipPolicyLibrary.policyLibrary': '国策库',
  'rsip.rsipPolicyLibrary.noArchivedPoliciesYetRemovedNodesWillBeStored':
    '国策库还是空的。被违反移除的国策会存到这里，随时可以恢复。',
  'rsip.rsipPolicyLibrary.archivedEntriesPreserveInternalizationProgressAndCanBeRestored':
    '被违反移除的国策。恢复后从「新建」重新开始，累计做到的天数会保留。',
  'rsip.rsipPolicyLibrary.restoreAsNewRoot': '顶层',
  'rsip.rsipPolicyLibrary.originalParent': '原位置：{title}',
  'rsip.rsipPolicyLibrary.originalParentGone':
    '原来挂在「{title}」下面，它已不在国策树中，所以默认恢复到顶层。',
  'rsip.rsipPolicyLibrary.restoreTo': '恢复到',
  'rsip.rsipPolicyLibrary.restored': '已恢复「{title}」，从「新建」重新开始。',
  'rsip.rsipRunHistory.runHistory': '轮次历史',
  'rsip.rsipRunHistory.noCollapseRecordsYetSignificantRollbacksWillBeRecorded':
    '还没有结束过的轮次。',
  'rsip.rsipRunHistory.explain':
    '一轮从开始建树算起，到「违反一条顶层国策」「国策组超过允许的违反次数」或「国策树被清空」时结束。违反挂在别的国策下面的国策，不会结束这一轮。',
  'rsip.rsipRunHistory.current': '第 {number} 轮进行中 · 第 {days} 天',
  'rsip.rsipRunHistory.totalRuns': '总轮次',
  'rsip.rsipRunHistory.longestDuration': '最长持续',
  'rsip.rsipRunHistory.avgPeakNodes': '每轮最多国策数（平均）',
  'rsip.rsipRunHistory.inProgress': '进行中',
  'rsip.rsipRunHistory.collapseReason': '结束原因：',
  'rsip.rsipSplitModeSection.sleepTemplate': '作息模板',
  'rsip.rsipSplitModeSection.exerciseTemplate': '运动模板',
  'rsip.rsipSplitModeSection.dietTemplate': '饮食模板',
  'rsip.rsipSplitModeSection.heading': '把大目标拆成几条小国策',
  'rsip.rsipSplitModeSection.explain':
    '从模板开始，或者自己写。每一条都应该是当天就能做完的具体动作。',
  'rsip.rsipSplitModeSection.templates': '模板：',
  'rsip.rsipSplitModeSection.goalLabel': '目标',
  'rsip.rsipSplitModeSection.rowTitleLabel': '第 {number} 条的标题',
  'rsip.rsipSplitModeSection.rowRuleLabel': '第 {number} 条的规则',
  'rsip.rsipSplitModeSection.removeRow': '移除第 {number} 条',
  'rsip.rsipSplitModeSection.goesUnder':
    '这些国策会挂在上方表单选中的「{title}」下面。',
  'rsip.rsipSplitModeSection.goesTopLevel':
    '这些国策会放在顶层。想挂在某条国策下面，请在上方表单选择上级国策。',
  'rsip.rsipSplitModeSection.strictKeepOne':
    '严格模式每天只能新增一条。先留下一条，其余的之后每天加一条。',
  'rsip.rsipSplitModeSection.addThese': '添加到国策树（{count} 条）',
  'rsip.rsipSplitModeSection.goalEGSleepEarlyAndWakeEarly':
    '目标，例如：早睡早起',
  'rsip.rsipSplitModeSection.addSubPolicy': '新增子国策',
  'rsip.rsipSplitModeSection.subPolicyTitle': '子国策标题',
  'rsip.rsipSplitModeSection.subPolicyRule': '子国策规则',
  'rsip.rsipSplitModeSection.passive': '被动',
  'rsip.rsipTaskLinkConfirmationDialog.confirmTaskIntegration': '确认任务联动',
  'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsViolatedThisMay':
    '要记下违反了国策「{nodeTitle}」吗？这条和下面的国策可能会移入国策库，也会用掉国策组的违反次数。',
  'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsExecutedToday':
    '要把国策「{nodeTitle}」记为今天做到了吗？',
  'rsip.rsipTaskLinkConfirmationDialog.confirm': '确认联动',
  'rsip.rsipTaskLinkPanel.rsipTaskIntegration': '任务与国策联动',
  'rsip.rsipTaskLinkPanel.taskEventsCanAutoUpdateRsipRsipTaskActionsDefaultTo':
    '让任务和国策互相带动。比如完成某个专注任务时，自动把对应的国策记为做到。',
  'rsip.rsipTaskLinkPanel.taskRsip': '任务带动国策',
  'rsip.rsipTaskLinkPanel.rsipTask': '国策带动任务',
  'rsip.rsipTaskLinkPanel.direction': '由哪一方触发',
  'rsip.rsipTaskLinkPanel.needsTasks':
    '有了任务之后，可以在这里设置「完成任务时自动把某条国策记为做到」。',
  'rsip.rsipTaskLinkPanel.needsPolicies':
    '先添加一条国策，之后可以在这里把它和任务联动起来。',
  'rsip.rsipTree.noPoliciesYetAddOneFromTheFormAbove':
    '尚无国策，先从上方表单添加一个吧。',
  'rsip.rsipTree.cannotChooseThisNodeAsParentWouldCreateA':
    '不能挂到它自己下面的国策上。',
  'rsip.rsipTree.selectANewParent': '选择挂到哪里',
  'rsip.rsipTree.moving': '正在移动：',
  'rsip.rsipTree.tapANodeToSetAsParentOr':
    '。点一条国策把它挂到下面，或者放到顶层。',
  'rsip.rsipTree.makeRoot': '放到顶层',
  'rsip.rsipTree.canvasHint': '拖动平移 · 按住 Ctrl/⌘ 滚动或双指捏合缩放',
  'rsip.rsipNodeEditDialog.title': '编辑国策',
  'rsip.rsipNodeEditDialog.save': '保存',
  'rsip.rsipNodeEditDialog.close': '关闭',
  'rsip.rsipNodeEditDialog.required': '标题和规则都不能为空。',
  'rsip.rsipNodeEditDialog.ruleChangeResets':
    '严格模式：改了规则就算新的承诺。保存后这条国策回到「新建」阶段，连续天数和强化层清零。',
  'rsip.rsipNodeEditDialog.saveFailed': '保存失败，请重试。',
  'rsip.rsipNodeEditDialog.mistakeHeading': '建错了？',
  'rsip.rsipNodeEditDialog.mistakeExplain':
    '删除会直接移除这条国策，不记为违反，也不进入国策库。如果是没做到，请用卡片上的「违反」。',
  'rsip.rsipNodeEditDialog.delete': '删除这条国策',
  'rsip.rsipNodeEditDialog.confirmDeleteSingle':
    '确定永久删除「{title}」吗？此操作无法撤销。',
  'rsip.rsipNodeEditDialog.confirmDeleteWithChildren':
    '确定永久删除「{title}」及下面的 {count} 条国策吗？此操作无法撤销。',
  'rsip.rsipNodeEditDialog.confirmDelete': '永久删除',
  'rsip.rsipNodeEditDialog.deleteFailed': '删除失败，请重试。',
  'rsip.rsipGroupDialog.title': '新建国策组',
  'rsip.rsipGroupDialog.explain':
    '把互相依赖的国策放进一组。组里可以承受一定次数的违反；超过这个次数，整组国策会一起移入国策库。',
  'rsip.rsipGroupDialog.name': '组名',
  'rsip.rsipGroupDialog.namePlaceholder': '例如：睡眠',
  'rsip.rsipGroupDialog.icon': '图标',
  'rsip.rsipGroupDialog.tolerance': '允许违反几次',
  'rsip.rsipGroupDialog.toleranceHint':
    '组里前 {count} 条因违反被移除时，只移除那一条；再多一条，整组都会移入国策库。',
  'rsip.rsipGroupDialog.toleranceZero':
    '0：组里任何一条被违反，整组都会移入国策库。',
  'rsip.rsipGroupDialog.nameRequired': '请填写组名。',
  'rsip.rsipGroupDialog.createFailed': '创建失败，请重试。',
  'rsip.rsipGroupDialog.create': '创建国策组',
  'rsip.rsipViolationDialog.closeDialog': '关闭对话框',
  'rsip.rsipViolationDialog.confirmViolation': '确认违反国策',
  'rsip.rsipViolationDialog.recordedInStats': '这次违反会记入统计，无法撤回。',
  'rsip.rsipViolationDialog.impactedDescendants': '一起移除的国策：',
  'rsip.rsipViolationDialog.violationReasonOptional': '违反原因（可选）',
  'rsip.rsipViolationDialog.repairHintOptional': '修复提示（可选）',
  'rsip.rsipViolationDialog.confirmViolationVariant2': '确认违反',
  'rsip.useRsipreparent.aPreviousReparentSaveIsStillInProgressTry':
    '上一次移动还在保存，请稍后再试。',
  'rsip.useRsipreparent.theNodeToMoveNoLongerExistsRefreshAnd':
    '要移动的国策已经不在了，请刷新后重试。',
  'rsip.useRsipreparent.theSelectedParentNoLongerExistsChooseAnotherParent':
    '选中的国策已经不在了，请换一条。',
  'rsip.useRsipreparent.cannotSelectTheNodeItselfAsParent':
    '不能挂到自己下面。',
  'rsip.useRsipreparent.cannotMoveANodeUnderItsDescendant':
    '不能挂到它自己下面的国策上。',
  'rsip.useRsipreparent.couldNotSaveTheNewParentTryAgain':
    '移动没有保存成功，请重试。',
  'rsip.useRsiptimers.timerComplete': '计时完成',
  'rsip.useRsiptimers.rsipTimerHasEnded': '国策计时结束了',
  'rsip.useRsiptimers.minutesMin': '{minutes} 分钟',
  'rsip.useRsipviewCreationActions.strictModeAllowsOneNewPolicyPerDayKeep':
    '严格模式每天最多新增一条国策，请只保留一条有效条目，或切换自由模式。',
  'rsip.useRsipviewCreationActions.addedOne':
    '已新增「{title}」，已在下方国策树中标出。',
  'rsip.useRsipviewCreationActions.addedMany':
    '已新增 {count} 条国策，已在下方国策树中标出第一条。',
  'rsip.taskLink.rsipTaskLinkForm.selectRsipNode': '选择国策',
  'rsip.taskLink.rsipTaskLinkForm.selectTaskGroup': '选择任务',
  'rsip.taskLink.rsipTaskLinkForm.group': '任务组',
  'rsip.taskLink.rsipTaskLinkForm.task': '任务',
  'rsip.taskLink.rsipTaskLinkForm.addLink': '新增联动',
  'rsip.taskLink.rsipTaskLinkForm.automation': '是否先问我',
  'rsip.taskLink.rsipTaskLinkForm.effect': '结果',
  'rsip.taskLink.rsipTaskLinkForm.event': '时机',
  'rsip.taskLink.rsipTaskLinkList.noIntegrationLinksYet': '还没有联动。',
  'rsip.taskLink.rsipTaskLinkList.toggle': '启用这条联动：{sentence}',
  'rsip.taskLink.rsipTaskLinkList.missingPolicy': '已移除的国策',
  'rsip.taskLink.rsipTaskLinkList.missingTask': '已删除的任务',
  'rsip.taskLink.taskLinkUi.taskCompleted': '任务完成',
  'rsip.taskLink.words.completed': '完成',
  'rsip.taskLink.words.interrupted': '被中断',
  'rsip.taskLink.words.cycleCompleted': '完成一整轮（任务组）',
  'rsip.taskLink.words.policyKept': '记为做到',
  'rsip.taskLink.words.kept': '做到',
  'rsip.taskLink.words.broken': '违反',
  'rsip.taskLink.words.start': '开始',
  'rsip.taskLink.words.schedule': '安排',
  'rsip.taskLink.words.automatically': '自动',
  'rsip.taskLink.words.afterAsking': '先问我，再',
  'rsip.taskLink.form.whenTask': '当任务',
  'rsip.taskLink.form.then': '时，',
  'rsip.taskLink.form.markPolicy': '把国策',
  'rsip.taskLink.form.as': '记为',
  'rsip.taskLink.form.whenPolicy': '当国策',
  'rsip.taskLink.form.isKeptThen': '记为做到时，',
  'rsip.taskLink.form.task': '任务',
  'rsip.taskLink.sentence.taskToPolicy':
    '任务「{task}」{event}时，{automation}把「{policy}」记为{effect}。',
  'rsip.taskLink.sentence.policyToTask':
    '「{policy}」记为做到时，{automation}{effect}任务「{task}」。',
  'ruleManager.ruleManagerViewView.loadingRules': '加载规则中...',
  'ruleManager.ruleManagerViewView.confirmDeletion': '确认删除',
  'ruleManager.ruleManagerViewView.deleteRuleDeleteConfirmationRuleName':
    '确定要删除规则 "{deleteConfirmationRuleName}" 吗？',
  'ruleManager.ruleManagerViewView.exceptionRules': '例外规则管理',
  'ruleManager.ruleManagerViewView.manageExceptionRulesForPausingOrEarlyCompletion':
    '管理暂停和提前完成的例外规则',
  'ruleManager.ruleManagerViewView.export': '导出',
  'ruleManager.ruleManagerViewView.searchRuleNameOrDescription':
    '搜索规则名称或描述...',
  'ruleManager.ruleManagerViewView.allTypes': '所有类型',
  'ruleManager.ruleManagerViewView.mostUsed': '按使用频率',
  'ruleManager.ruleManagerViewView.name': '按名称',
  'ruleManager.ruleManagerViewView.lastUsed': '按最近使用',
  'ruleManager.ruleManagerViewView.noMatchingRules': '没有找到匹配的规则',
  'ruleManager.ruleManagerViewView.noRulesYet': '还没有规则',
  'ruleManager.ruleManagerViewView.tryAdjustingYourSearchOrFilters':
    '尝试调整搜索条件或筛选器',
  'ruleManager.ruleManagerViewView.createYourFirstExceptionRuleToGetStarted':
    '创建第一个例外规则来开始使用',
  'ruleManager.ruleManagerViewView.createRule': '创建规则',
  'ruleManager.ruleManagerFormModal.editRule': '编辑规则',
  'ruleManager.ruleManagerFormModal.createRule': '创建新规则',
  'ruleManager.ruleManagerFormModal.suggestedRuleNames': '建议的规则名称：',
  'ruleManager.ruleManagerFormModal.ruleName': '规则名称 *',
  'ruleManager.ruleManagerFormModal.eGBathroomBreakWaterPhoneCall':
    '例如：上厕所、喝水、接电话',
  'ruleManager.ruleManagerFormModal.ruleType': '规则类型 *',
  'ruleManager.ruleManagerFormModal.pauseOnlyCanOnlyPauseTheTimer':
    '仅暂停 - 只能用于暂停计时',
  'ruleManager.ruleManagerFormModal.earlyCompletionOnlyCanOnlyCompleteTasksEarly':
    '仅提前完成 - 只能用于提前完成任务',
  'ruleManager.ruleManagerFormModal.descriptionOptional': '描述（可选）',
  'ruleManager.ruleManagerFormModal.describeThisException':
    '详细描述这个例外情况...',
  'ruleManager.ruleManagerFormModal.update': '更新',
  'ruleManager.ruleManagerFormModal.create': '创建',
  'ruleManager.useRuleManagerActions.failedToCreateRulePleaseTryAgain':
    '创建规则失败，请重试',
  'ruleManager.useRuleManagerActions.failedToUpdateRulePleaseTryAgain':
    '更新规则失败，请重试',
  'ruleManager.useRuleManagerActions.failedToDeleteRule': '删除规则失败',
  'ruleManager.useRuleManagerActions.failedToExportRules': '导出规则失败',
  'ruleManager.useRuleManagerData.failedToLoadRules': '加载规则失败',
  'ruleSelectionDialog.dialogFooter.cancel': '取消操作',
  'ruleSelectionDialog.dialogHeader.chooseExceptionRule': '选择例外规则',
  'ruleSelectionDialog.errorBanner.dismissError': '关闭错误提示',
  'ruleSelectionDialog.pauseDurationCard.pauseDuration': '暂停时长设置',
  'ruleSelectionDialog.pauseDurationCard.pauseDurationInMinutes':
    '暂停时长（分钟）',
  'ruleSelectionDialog.pauseDurationCard.minutes': '输入分钟',
  'ruleSelectionDialog.pauseDurationCard.indefinite': '无限时间',
  'ruleSelectionDialog.searchBar.searchRules': '搜索规则',
  'ruleSelectionDialog.searchBar.searchRulesOrTypeANewRuleName':
    '搜索规则或输入新规则名称...',
  'ruleSelectionDialog.pauseTimer': '暂停计时',
  'ruleSelectionDialog.earlyCompletion': '提前完成',
  'taskCompletionDialog.notesSection.notesOptional': '备注（可选）',
  'taskCompletionDialog.notesSection.addMoreDetailsOrThoughts':
    '添加更多详细信息或感想…',
  'taskCompletionDialog.notesSection.ctrlEnterToCompleteEscToCancel':
    '按 Ctrl+Enter 完成，按 Esc 取消',
  'taskCompletionDialog.notesSection.addNotes': '添加备注',
  'taskCompletionDialog.notesSection.addNotesVariant2': '+ 添加备注',
  'taskCompletionDialog.taskCompletionDialogFooter.completeTask': '完成任务',
  'taskCompletionDialog.taskDescriptionSection.optional': '（可选）',
  'taskCompletionDialog.taskDescriptionSection.showHistory': '显示历史描述',
  'taskCompletionDialog.taskDescriptionSection.history': '历史',
  'taskCompletionDialog.taskDescriptionSection.eGFinishCs61aPart1TabToAddNotes':
    '例如：完成 CS61A 的第一部分（按 Tab 添加备注或自动填充）',
  'taskCompletionDialog.taskDescriptionSection.eGFinishCs61aPart1OptionalTabToAdd':
    '例如：完成 CS61A 的第一部分（可选，按 Tab 添加备注）',
  'taskCompletionDialog.taskDescriptionSection.recentDescriptions':
    '最近的任务描述',
  'taskCompletionDialog.taskDescriptionSection.tabToAddNotesOrAutoFillShiftTabForHistory':
    '按 Tab 添加备注或自动填充，按 Shift+Tab 显示历史，按 Enter 完成',
  'taskCompletionDialog.taskDescriptionSection.descriptionOptionalTabToAddNotesEnterToComplete':
    '任务描述可选，按 Tab 添加备注，按 Enter 完成',
  'taskGroupEditor.actionButtons.createGroup': '创建任务群',
  'taskGroupEditor.basicInfoSection.setTheBasicInformationForThisGroup':
    '设置任务群的基本信息',
  'taskGroupEditor.basicInfoSection.groupName': '任务群名称',
  'taskGroupEditor.basicInfoSection.giveYourGroupAClearAndRecognizableName':
    '为您的任务群起一个清晰易懂的名称',
  'taskGroupEditor.basicInfoSection.eGFinalsStudyPlanWebsiteProjectWorkoutPlan':
    '例如：期末复习计划、网站开发项目、健身训练计划',
  'taskGroupEditor.basicInfoSection.groupDescription': '任务群描述',
  'taskGroupEditor.basicInfoSection.describeTheGoalAndScopeOfThisGroup':
    '详细描述这个任务群的目标和范围',
  'taskGroupEditor.basicInfoSection.describeTheGoalAndScopeEGFinalsStudyPlan':
    '描述这个任务群的目标和范围，例如：期末复习计划，包含各科目的复习、练习题和模拟考试等',
  'taskGroupEditor.bookingSettingsSection.bookingSettings': '预约功能设置',
  'taskGroupEditor.bookingSettingsSection.configureBookingSignalDurationAndCompletionCondition':
    '配置预约信号、时长和完成条件',
  'taskGroupEditor.bookingSettingsSection.completionCondition': '预约完成条件',
  'taskGroupEditor.bookingSettingsSection.eGOpenTheFirstSubtaskPrepareYourMaterials':
    '例如：打开第一个子任务、准备好工作材料',
  'taskGroupEditor.bookingSettingsSection.thisIsTheActionYouMustCompleteDuringBookingSignaling':
    '这是你在预约时间内必须完成的动作，标志着正式开始执行任务群。',
  'taskGroupEditor.durationSection.howLongTheBookingPhaseLastsForPreparationAnd':
    '预约阶段的持续时间，用于准备和调整状态',
  'taskGroupEditor.taskGroupEditorView.editGroup': '编辑任务组',
  'taskGroupEditor.taskGroupEditorView.createGroup': '新建任务组',
  'taskGroupEditor.taskGroupEditorView.editGroupVariant2': '编辑任务组',
  'taskGroupEditor.taskGroupEditorView.createGroupVariant2': '新建任务组',
  'taskGroupEditor.taskGroupEditorView.groupSideRsipLinks':
    '任务组侧 RSIP 联动',
  'taskGroupEditor.taskGroupEditorView.configureLinksForThisTaskGroupDirectlyInThe':
    '可在编辑器中直接为该任务组配置联动。冲突采用最后写入生效（LWW）。',
  'taskGroupEditor.taskGroupEditorView.saveThisTaskGroupFirstThenConfigureRsipLinks':
    '请先保存任务组，再在这里配置 RSIP 联动。',
  'useChainDetail.interruptedByUser': '用户主动中断',
  'useTaskGroupEditor.pleaseEnterAGroupName': '请输入任务群名称',
  'useTaskGroupEditor.pleaseEnterAGroupDescription': '请输入任务群描述',
  'useTaskGroupEditor.pleaseChooseABookingSignal': '请选择预约信号',
  'useTaskGroupEditor.pleaseEnterACustomBookingSignal': '请输入自定义预约信号',
  'useTaskGroupEditor.pleaseEnterABookingCompletionCondition':
    '请输入预约完成条件',
  'virtualizedRuleList.createNewRuleItem.createNewRuleSearchQuery':
    '创建新规则: "{searchQuery}"',
  'virtualizedRuleList.createNewRuleItem.createAChainSpecificRule':
    '为当前任务链创建专属规则',
  'virtualizedRuleList.emptyState.noMatchingRulesFound': '未找到匹配的规则',
  'virtualizedRuleList.emptyState.noRulesAvailable': '暂无可用规则',
  'virtualizedRuleList.emptyState.createSearchQuery': '创建 "{searchQuery}"',
  'virtualizedRuleList.formatting.justNow': '刚刚',
  'virtualizedRuleList.formatting.prefixMatch': '前缀匹配',
  'virtualizedRuleList.formatting.containsMatch': '包含匹配',
  'virtualizedRuleList.formatting.fuzzyMatch': '模糊匹配',
  'sessions.completion.saveIsNotConfirmedYourTaskIsRetainedRetry':
    '保存尚未确认，请重试完成操作；任务已保留。',
  'sessions.completion.groupCompletedACycle': '任务群完成一轮',
  'sessions.groupStartFlow.groupHasExpired': '任务群已超时',
  'sessions.groupStartFlow.cycleUpdatedGroupTotalCompletionsCompletedStartingCycleUpdatedGroupTotalCompletionsNext':
    '第{updatedGroupTotalCompletions}轮已完成，正在开始第{updatedGroupTotalCompletionsNext}轮',
  'sessions.scheduling.failedToSchedulePleaseTryAgain': '预约失败，请重试',
  'sessions.scheduling.scheduleCompleted': '预约已完成',
  'sessions.scheduling.failedToCompleteBookingPleaseTryAgain':
    '完成预约失败，请重试',
  'sessions.start.failedToPersistSessionDatabaseMayBeReadOnlyOr':
    '无法保存任务会话：数据库可能处于只读状态或写入被拒绝（查看控制台）',
  'sessions.start.failedToCreateBettingSessionDatabaseMayBeReadOnly':
    '无法创建押注会话：数据库可能处于只读状态（查看控制台）',
  'useChainsDomain.saveFailedSafeDetail': '保存失败: {safeDetail}',
  'useChainsDomain.saveFailedCheckTheConsoleForDetailsThenTry':
    '保存失败，请重试（详情见控制台）',
  'useCheckinDomain.dailyCheckInRequiresLogin': '签到功能需要登录后使用',
  'useCheckinDomain.failedToLoadCheckInDataCheckTheConsoleFor':
    '加载签到数据失败，请重试（详情见控制台）',
  'useCheckinDomain.checkInFailedCheckTheConsoleForDetailsThenTry':
    '签到失败，请重试（详情见控制台）',
  'useCheckinDomain.checkedInEarnedResultPointsEarnedPointsStreakResultConsecutiveDaysDays':
    '签到成功！获得{resultPointsEarned} 积分，连续签到{resultConsecutiveDays} 天',
  'useCheckinDomain.checkInFailed': '签到失败',
  'useGroupDomain.toastPrefixSafeDetailCheckTheConsoleForDetails':
    '{toastPrefix}: {safeDetail}\n\n请查看控制台了解详细信息，然后重试',
  'useGroupDomain.copy': '(副本)',
  'useGroupDomain.failedToUpdateRepeatCount': '重复次数更新失败',
  'useGroupDomain.failedToUpdateRepeatCountCheckTheConsoleFor':
    '重复次数更新失败，请重试（详情见控制台）',
  'useImportExportDomain.authenticationFailedDuringImportPleaseMakeSureYouAre':
    '导入时身份验证失败：请确保您已正确登录，然后重试导入操作。',
  'useImportExportDomain.noValidChainsFoundToImport':
    '没有有效的链条数据可导入',
  'useRecycleBinDomain.deleteFailedSafeDetail': '删除失败: {safeDetail}',
  'useRecycleBinDomain.deleteFailedCheckTheConsoleForDetailsThenTry':
    '删除失败，请重试（详情见控制台）',
  'useRecycleBinDomain.couldNotRestoreStateAfterTheErrorRefreshThePage':
    '发生错误后无法恢复状态，建议刷新页面。',
  'duplication.enhancedHandler.creationHandlers.ruleTypeRuleTypeDoesNotMatchRequested':
    '使用的规则类型 ({ruleType}) 与请求的类型 ({requestedType}) 不匹配',
  'duplication.enhancedHandler.creationHandlers.similarRulesFoundSimilarNames':
    '发现相似规则: "{similarNames}"',
  'duplication.enhancedHandler.suggestionHelpers.ruleNameExistingRules0nameAlreadyExists':
    '规则名称 "{existingRules0Name}" 已存在',
  'feedback.errorMessageFormatter.invalidRuleTypePleaseCheckTheRuleSettings':
    '规则类型无效，请检查规则设置',
  'feedback.errorMessageFormatter.validationFailedSafeDetail':
    '输入验证失败：{safeDetail}',
  'feedback.errorMessageFormatter.validationFailed': '输入验证失败',
  'feedback.errorMessageFormatter.failedToSaveDataPleaseCheckYourConnectionOr':
    '数据保存失败，请检查网络连接或重试',
  'feedback.errorMessageFormatter.ruleNotFound': '规则不存在',
  'feedback.errorMessageFormatter.duplicateRuleName': '规则名称重复',
  'feedback.errorMessageFormatter.ruleTypeMismatch': '规则类型不匹配',
  'feedback.errorMessageFormatter.invalidRuleType': '规则类型无效',
  'feedback.errorMessageFormatter.saveFailed': '数据保存失败',
  'feedback.errorMessageFormatter.theSelectedRuleNoLongerExistsItMayHave':
    '所选的规则不存在，可能已被删除。请选择其他规则或创建新规则。',
  'feedback.errorMessageFormatter.theRuleDoesNotExistOrHasBeenDeleted':
    '规则不存在或已被删除，请选择其他规则或创建新规则。',
  'feedback.errorMessageFormatter.thisRuleNameAlreadyExistsPleaseChooseADifferent':
    '规则名称已存在，请选择不同的名称或使用现有规则。',
  'feedback.errorMessageFormatter.thisRuleTypeDoesNotMatchTheCurrentAction':
    '规则类型与当前操作不匹配，请选择正确类型的规则。',
  'importExport.import.chains.invalidImportFormatNoValidChainsFound':
    '导入数据格式错误：未找到有效的链条数据。',
  'importExport.import.chains.importDataContainsDuplicateChainIdSourceId':
    '导入数据包包含重复的链条ID: {sourceId}',
  'importExport.import.chains.untitledChain': '未命名链条',
  'importExport.import.payload.invalidImportFormatFileContentIsNotAnObject':
    '导入数据格式错误：文件内容不是对象。',
  'importExport.import.rsipCore.untitledPolicy': '未命名国策',
  'platform.systemNotificationService.taskFailed': '任务失败',
  'platform.systemNotificationService.taskEndingSoon': '任务即将结束',
  'platform.systemNotificationService.scheduleExpiring': '预约即将到期',
  'platform.systemNotificationService.scheduleFailed': '预约失败',
  'ruleManager.ruleMaintenanceService.similarRulesFoundSimilarRuleNames':
    '发现相似规则: {similarRuleNames}',
  'storage.storageContext.supabaseIsNotConfiguredSoCloudModeIsUnavailable':
    '未检测到 Supabase 配置，无法切换到云端模式。',
  'storage.storageContext.failedToLoadCloudStorageSwitchedBackToLocal':
    '加载云端存储失败，已自动切回本地模式。',
  'storage.storageContext.initializingStorage': '初始化存储…',
  'platformAdapters.updater.newVersionFoundUpdatingAndRestarting':
    '检测到新版本，正在自动更新并重启…',
  'importUnitsModal.controllerSelectedUnitsSizeSelectedModeLabel':
    '已选择 {controllerSelectedUnitsSize} 个任务单元（{modeLabel}）',
  'ruleItem.diffDaysDAgo': '{diffDays}天前',
  'ruleItem.weeksWAgo': '{weeks}周前',
  'ruleItem.monthsMoAgo': '{months}个月前',
  'auxiliaryJudgment.auxiliaryJudgmentActions.bookingStreakResetsFromPropsChainAuxiliaryStreakTo0':
    '辅助链记录将从 #{propsChainAuxiliaryStreak} 清零为 #0',
  'bettingModal.bettingFormSections.betAmountPts': '≈ {betAmount} 积分',
  'bettingModal.useBetPlacementForm.betPlacedBetNumAmountPointsPotentialPayoutResultValuePotentialPayoutPoints':
    '押注成功！押注 {numAmount} 积分，潜在收益 {resultValuePotentialPayout} 积分',
  'groupCard.groupCardSummary.groupTotalCompletionsCycles':
    '#{groupTotalCompletions}轮',
  'groupCard.groupCardSummary.cycleGroupTotalCompletions1InProgress':
    '• 第{groupTotalCompletions1}轮进行中',
  'groupView.groupOverview.completedGroupTotalCompletionsCycles':
    '已完成 {groupTotalCompletions} 轮',
  'groupView.groupOverview.progressCompletedProgressTotalRepeats':
    '({progressCompleted}/{progressTotal} 重复次数)',
  'groupView.groupViewHeader.cyclePropsGroupTotalCompletions1InProgress':
    '🔄 第{propsGroupTotalCompletions1}轮进行中',
  'recycleBinModal.bulkActionsBar.selectedChainsCountSelected':
    '已选择 {selectedChainsCount} 项',
  'recycleBinModal.timeFormat.diffMinutesMinAgo': '{diffMinutes}分钟前',
  'ruleSelectionDialog.chainInfoCard.elapsedMathFloorSessionContextElapsedTime60Min':
    '已进行 {mathFloorSessionContextElapsedTime60} 分钟',
  'ruleSelectionDialog.chainInfoCard.mathFloorSessionContextRemainingTime60MinRemaining':
    '，剩余 {mathFloorSessionContextRemainingTime60} 分钟',
  'ruleSelectionDialog.dialogHeader.chooseARuleForActionLabel':
    '为{actionLabel}操作选择适用的规则',
  'virtualizedRuleList.formatting.diffHoursHAgo': '{diffHours}小时前',
  'platform.systemNotificationService.quotedChainNameReason':
    '{quotedChainName}：{reason}',
  'platform.systemNotificationService.chainNameCompletedSuffixCurrentStreakStreak':
    '"{chainName}"已完成！{suffix}当前记录: #{streak}',
  'platform.systemNotificationService.chainNameHasTimeRemainingLeftStayFocused':
    '"{chainName}"还剩{timeRemaining}，请继续保持专注！',
  'platform.systemNotificationService.chainNameScheduleHasTimeRemainingLeftGetReady':
    '"{chainName}"预约还剩{timeRemaining}，请准备开始任务！',
  'platform.systemNotificationService.chainNameScheduleExpiredAdjudicationRequired':
    '"{chainName}"预约时间已到期，需要进行规则判定。',
  'useSafeSaveChains.saveFailedReloaded': '保存失败，已从存储重新加载任务链。',
} satisfies Record<TranslationKey, string>;
