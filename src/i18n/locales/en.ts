/**
 * English UI text. Its keys define `TranslationKey`, and its templates define
 * the placeholders each key takes. Loaded on demand through `i18n/catalog.ts`.
 */
export const enTranslations = {
  'rsip.splitTemplate.sleep.goal': 'Sleep early and wake early',
  'rsip.splitTemplate.sleep.bedtime.title': 'Sleep before 23:00',
  'rsip.splitTemplate.sleep.bedtime.rule':
    'Start wind-down at 22:45 and be in bed before 23:00.',
  'rsip.splitTemplate.sleep.noScreen.title': 'No-screen before sleep',
  'rsip.splitTemplate.sleep.noScreen.rule':
    'After 22:30, keep phone only for alarm use.',
  'rsip.splitTemplate.exercise.goal': 'Stable exercise habit',
  'rsip.splitTemplate.exercise.changeClothes.title':
    'Change into workout clothes',
  'rsip.splitTemplate.exercise.changeClothes.rule':
    'Change into workout clothes within 10 minutes after getting home.',
  'rsip.splitTemplate.exercise.minimumDose.title': 'Minimum exercise dose',
  'rsip.splitTemplate.exercise.minimumDose.rule':
    'Complete at least 10 minutes of walking or stretching daily.',
  'rsip.splitTemplate.diet.goal': 'Diet control',
  'rsip.splitTemplate.diet.mealPrep.title': 'Prep meals in advance',
  'rsip.splitTemplate.diet.mealPrep.rule':
    'Prepare next-day lunch during weekday evenings.',
  'rsip.splitTemplate.diet.snackCutoff.title': 'Night snack cutoff',
  'rsip.splitTemplate.diet.snackCutoff.rule':
    'No high-sugar snacks after 21:00.',
  'rsip.interaction.toleranceRemaining':
    'Group “{groupTitle}” can absorb this violation; the rest of the group is not affected.',
  'rsip.interaction.toleranceExhausted':
    'Group “{groupTitle}” has used up its allowed violations: this one moves the whole group to the library.',
  'rsip.interaction.kept': 'Recorded: you kept “{title}” today.',
  'rsip.interaction.promoted': '{icon} “{title}” moved up to {phase}.',
  'rsip.interaction.linkedTaskTitle': 'Continue with the linked task?',
  'rsip.interaction.linkedTaskStart':
    'Recorded as kept. This policy is linked to “{targetChainName}”. Start it now?',
  'rsip.interaction.linkedTaskSchedule':
    'Recorded as kept. This policy is linked to “{targetChainName}”. Schedule it now?',
  'rsip.interaction.linkedTaskAccept': 'Yes',
  'rsip.interaction.linkedTaskDecline': 'Not now',
  'rsip.rsipPolicyLibrary.status':
    'Kept {days} days in total ({progress}% to internalized) · in and out of the library {times} times',
  'rsip.rsipModeSwitch.mode': 'Mode',
  'rsip.rsipModeSwitch.free': 'Free',
  'rsip.rsipModeSwitch.strict': 'Strict',
  'rsip.rsipModeSwitch.strictExplain':
    'Strict: at most one new policy a day, and each day you record whether you kept each one. Streaks move policies up a stage.',
  'rsip.rsipModeSwitch.freeExplain':
    'Free: add as many policies as you like; nothing is recorded day to day.',
  'rsip.rsipModeSwitch.openStreak': 'Tree opened {days} days in a row',
  'rsip.rsipModeSwitch.leaveStrictTitle': 'Switch to free mode?',
  'rsip.rsipModeSwitch.leaveStrictMessage':
    'Strict mode holds you to one new policy a day and a daily record. In free mode you can add freely, and daily records and stage progress are hidden until you come back. Your data is kept.',
  'rsip.rsipModeSwitch.leaveStrictConfirm': 'Switch to free',
  'rsip.rsipModeSwitch.stayStrict': 'Stay strict',
  'rsip.rsipPhaseBadge.new': 'New',
  'rsip.rsipPhaseBadge.stable': 'Stable',
  'rsip.rsipPhaseBadge.internalized': 'Internalized',
  'rsip.rsipPhaseBadge.newHint':
    'New (E0): keep it 7 days in a row to make it Stable',
  'rsip.rsipPhaseBadge.stableHint':
    'Stable (E1): keep it 21 days in a row to make it Internalized',
  'rsip.rsipPhaseBadge.internalizedHint':
    'Internalized (E2): it is a habit now, and you can add reinforcement',
  'rsip.rsipPhaseProgress.internalized':
    'Internalized: this one is a habit now',
  'rsip.rsipPhaseProgress.toNextPhase':
    '{days} more days in a row to reach {phase}',
  'rsip.rsipPhaseProgress.streak': '{days}-day streak',
  'rsip.rsipPhaseProgress.label': 'Progress to the next stage',
  'rsip.rsipViolationDialog.reinforcementWarning':
    'This policy has reinforcement, so this violation only removes one layer (+{currentLevel} → +{nextLevel}). The policy stays.',
  'rsip.rsipViolationDialog.removalWarning':
    'This policy and the {count} listed below leave the tree and move to the policy library. You can restore them there, but their stability phase and streak restart from zero.',
  'rsip.rsipViolationDialog.removalWarningSingle':
    'This policy leaves the tree and moves to the policy library. You can restore it there, but its stability phase and streak restart from zero.',
  'rsip.rsipRunHistory.collapseNodeTitle': ' ({title})',
  'rsip.rsipRunHistory.durationDays': '{days} days',
  'rsip.rsipRunHistory.runNumber': 'Run #{number}',
  'rsip.rsipRunHistory.runSummary':
    'Lasted {days} days · up to {count} policies',
  'errors.detail.databaseReadOnly':
    'The database is read-only and rejected the write (possibly due to Supabase quota, disk space, or project status). Check usage and project status in the Supabase Dashboard.',
  'errors.detail.network':
    'Network error: unable to connect to Supabase. Check your connection or try again later.',
  'errors.detail.auth':
    'Your login session is invalid or expired. Sign in again and retry.',
  'errors.detail.rls':
    'Permission denied by RLS. Ensure you are signed in and that the Supabase RLS policy permits this operation.',
  'errors.detail.timeLimitRequired':
    'Task group could not be saved: a time limit (timeLimitHours) is required. You can use the default of 24 hours.',
  'errors.detail.timeLimitPositive':
    'Task group could not be saved: the time limit must be positive (1–168 hours recommended).',
  'errors.detail.rateLimited':
    'Too many requests (429). Please try again later.',
  'errors.detail.projectPaused':
    'The Supabase project may be paused or waking up. Wait a moment and try again.',
  'errors.detail.code': 'Error code: {code}',

  'rsipInsights.recommendations.grouping.title': 'Group related policies',
  'rsipInsights.recommendations.grouping.rationale':
    'With many ungrouped policies, one violation can take out more of the tree than you expect.',
  'rsipInsights.recommendations.grouping.createGroups':
    'Create 1-2 policy groups for related branches.',
  'rsipInsights.recommendations.grouping.faultTolerance':
    'Start each group at one allowed violation.',
  'rsipInsights.recommendations.grouping.relatedNodes':
    'Put policies that depend on each other in the same group.',
  'rsipInsights.recommendations.reinforcement.title':
    'Reinforce internalized policies',
  'rsipInsights.recommendations.reinforcement.rationale':
    'A reinforcement layer turns a future violation into a lost layer instead of a lost policy.',
  'rsipInsights.recommendations.reinforcement.prioritizeNodes':
    'Reinforce these first: {nodes}',
  'rsipInsights.recommendations.reinforcement.weeklyLevel':
    'Add one layer for each full week you keep it.',
  'rsipInsights.recommendations.passive.title':
    'Let your surroundings do some of the work',
  'rsipInsights.recommendations.passive.rationale':
    'You have broken policies recently, and few of your policies are passive. A passive policy is kept by your setup (an app limit, a phone left in another room), so it costs no willpower.',
  'rsipInsights.recommendations.passive.unstableBranches':
    'Add at least one passive policy under each branch you keep breaking.',
  'rsipInsights.recommendations.passive.preferAutomation':
    'Prefer settings and changes to your space over plain resolve.',
  'rsipInsights.recommendations.passive.markNodes':
    'Turn on “Passive” for those policies so you can track them.',
  'rsipInsights.recommendations.automation.title': 'Link tasks and policies',
  'rsipInsights.recommendations.automation.rationale':
    'Nothing is linked yet. A link records a policy for you when you finish a task.',
  'rsipInsights.recommendations.automation.startWithTaskCompleted':
    'Start with: when a task is completed, mark its policy as kept.',
  'rsipInsights.recommendations.automation.addPromptStartChain':
    'For key tasks, add: when a policy is kept, offer to start the task.',
  'rsipInsights.recommendations.automation.keepConfirmMode':
    'At first, have policy-to-task links ask before acting.',
  'rsipInsights.recommendations.rebuild.title': 'Rebuild from the library',
  'rsipInsights.recommendations.rebuild.rationale':
    'Your recent runs are getting shorter. Bring back policies you have kept before instead of only adding new ones.',
  'rsipInsights.recommendations.rebuild.restoreLibraryEntries':
    'Restore 1–2 library policies with the most days kept.',
  'rsipInsights.recommendations.rebuild.limitNewHighRiskPolicies':
    'This week, add at most one new policy that is hard to keep.',
  'rsipInsights.recommendations.fallback.sleep':
    'Fallback: lock wake-up time first, then shift bedtime.',
  'rsipInsights.recommendations.fallback.exercise':
    'Fallback: use a 5-minute minimum exercise version.',
  'rsipInsights.recommendations.fallback.diet':
    'Fallback: replace one high-sugar item per day.',
  'rsipInsights.recommendations.fallback.default':
    'Fallback: reduce to a 10-minute version for 7 days.',
  'rsipInsights.recommendations.ruralFirst.title': 'Restart from the easy wins',
  'rsipInsights.recommendations.ruralFirst.rationale':
    'Recent violations and ended runs show the hard, central policies are not holding. Rebuild from cheap policies you usually keep (“surround the cities from the countryside”).',
  'rsipInsights.recommendations.ruralFirst.freezeNodes':
    'Pause these risky policies for now: {nodes}',
  'rsipInsights.recommendations.ruralFirst.freezeUnstablePolicy':
    'Pause one hard policy you keep breaking for 3–7 days.',
  'rsipInsights.recommendations.ruralFirst.prioritizeCandidates':
    'Lock these in first: {nodes}',
  'rsipInsights.recommendations.ruralFirst.promoteLowCostPolicies':
    'Focus on 2–3 policies that cost little to break.',
  'rsipInsights.recommendations.split.title': 'Break up “{title}”',
  'rsipInsights.recommendations.split.rationale':
    'It is costly to break and you break it often: it is probably too big.',
  'rsipInsights.recommendations.split.microPolicies':
    'Use “Break a big goal into small policies” to turn it into 3–5 small ones.',
  'rsipInsights.recommendations.split.passiveGuardrail':
    'Include at least one passive policy.',
  'rsipInsights.recommendations.split.executionTime':
    'Each small policy should take 10–20 minutes at most.',
  'rsipInsights.listSeparator': ', ',
  'chainEditor.presets.trigger.headphones':
    'Put on noise-cancelling headphones',
  'chainEditor.presets.trigger.ide': 'Open your IDE',
  'chainEditor.presets.trigger.desk': 'Sit at your desk',
  'chainEditor.presets.trigger.workoutClothes': 'Put on workout clothes',
  'chainEditor.presets.trigger.coffee': 'Make a cup of coffee',
  'chainEditor.presets.trigger.custom': 'Custom trigger',
  'chainEditor.presets.signal.snapFingers': 'Snap your fingers',
  'chainEditor.presets.signal.phoneAlarm': 'Set a phone alarm',
  'chainEditor.presets.signal.deskBell': 'Ring the desk bell',
  'chainEditor.presets.signal.startBooking': 'Say “Start booking”',
  'chainEditor.presets.signal.custom': 'Custom signal',
  'chainEditor.presets.trigger.taskGroupContainer': 'Task group container',
  'chainEditor.presets.trigger.firstSubtask': 'Start the first subtask',
  'chainTree.types.unit': 'Unit',
  'chainTree.types.group': 'Group',
  'chainTree.types.assault': 'Assault',
  'chainTree.types.recon': 'Recon',
  'chainTree.types.command': 'Command',
  'chainTree.types.special_ops': 'Special ops',
  'chainTree.types.engineering': 'Engineering',
  'chainTree.types.quartermaster': 'Quartermaster',
  'intro.nav.signIn': 'Sign In',
  'intro.nav.signUp': 'Sign Up',
  'intro.nav.startJourney': 'Start Journey',
  'intro.nav.startJourneySubtext': 'Open-source on GitHub. Free to use.',
  'intro.hero.tag': 'MOMENTUM v2.0',
  'intro.hero.titleline1': 'Master Your',
  'intro.hero.titleline2': 'Focus Protocol',
  'intro.hero.desc':
    'The mathematical solution to self-control. Solving procrastination through the CTDP scientific model.',
  'intro.theory.title': 'Theoretical Basis',
  'intro.theory.desc': 'Mathematical framework for behavioral economics.',
  'intro.theory.modelTitle': 'The Integral Model',
  'intro.theory.insightTitle': 'Key Insight',
  'intro.theory.insightDesc':
    'The brain rewards short-term dopamine. We fix the weight function W(τ) to prioritize long-term value.',
  'intro.theory.valueFunc.title': 'Value V(τ)',
  'intro.theory.valueFunc.desc': 'Future value estimation',
  'intro.theory.weightFunc.title': 'Weight W(τ)',
  'intro.theory.weightFunc.desc': 'Time preference discounting',
  'intro.theory.cards.social.title': 'Distraction',
  'intro.theory.cards.social.desc': 'High Impulse, Net Negative',
  'intro.theory.cards.work.title': 'Deep Work',
  'intro.theory.cards.work.desc': 'Low Impulse, Net Positive',
  'intro.principles.title': 'Core Principles',
  'intro.principles.list.0.title': 'SACRED SEAT',
  'intro.principles.list.0.desc': 'Value Compression',
  'intro.principles.list.0.detail':
    "Bind the entire chain's value to a single trigger action.",
  'intro.principles.list.1.title': 'PRECEDENT LAW',
  'intro.principles.list.1.desc': 'Binary Constraints',
  'intro.principles.list.1.detail':
    'Zero tolerance for broken windows. Reset or Allow.',
  'intro.principles.list.2.title': 'TIME DELAY',
  'intro.principles.list.2.desc': 'Resistance Shifting',
  'intro.principles.list.2.detail':
    'Use 15-min buffers to bypass startup inertia.',
  'intro.features.title': 'System Modules',
  'intro.features.desc': 'Engineered for flow state.',
  'intro.features.list.0.title': 'Chain Mgmt',
  'intro.features.list.0.desc': 'Independent execution threads.',
  'intro.features.list.1.title': 'Reservation',
  'intro.features.list.1.desc': 'Startup inertia buffer.',
  'intro.features.list.2.title': 'Adjudication',
  'intro.features.list.2.desc': 'Strict logic enforcement.',
  'intro.features.list.3.title': 'Analytics',
  'intro.features.list.3.desc': 'Visualized progression.',
  'intro.benefits.title': 'Why Momentum',
  'intro.benefits.list.0.title': 'Scientific',
  'intro.benefits.list.0.desc': 'Math-proven models.',
  'intro.benefits.list.1.title': 'Instant',
  'intro.benefits.list.1.desc': 'Zero adaptation time.',
  'intro.benefits.list.2.title': 'Durable',
  'intro.benefits.list.2.desc': 'Anti-fragile design.',
  'intro.openProject': 'Open project on GitHub',
  'intro.features.heading': 'Engineered for Flow State',
  'intro.localMode': 'Switch to local mode',
  'intro.scrollDown': 'Scroll down',
  'intro.theory.heading': 'Re-engineering Willpower',
  'intro.principles.heading': 'The Trinity',
  'intro.illustration.title': 'Proof, not vibes.',
  'intro.illustration.diagramAlt': 'CTDP integral model diagram',
  'time.hoursMinutes': '{hours}h {minutes}m',
  'time.hours': '{hours}h',
  'time.minutes': '{minutes}m',
  'time.minutesSeconds': '{minutes}m {seconds}s',
  'time.seconds': '{seconds}s',
  'time.lessThanMinute': 'less than 1 minute',
  'time.spent': 'Time spent: {duration}',
  'time.last': 'Last time: {duration}',
  'time.first': 'First time',
  'time.expired': 'Expired',
  'time.unlimited': 'No time limit',
  'time.noFixedDuration': 'No fixed duration',
  'time.minimumDuration': '{label} (minimum {minimum})',
  'time.dayAgo': '{count} day ago',
  'time.daysAgo': '{count} days ago',
  'time.hourAgo': '{count} hour ago',
  'time.hoursAgo': '{count} hours ago',
  'pet.stage.egg': 'Egg',
  'pet.stage.baby': 'Baby',
  'pet.stage.child': 'Child',
  'pet.stage.teen': 'Teen',
  'pet.stage.adult': 'Adult',
  'pet.stage.elder': 'Elder',
  'pet.stats.fullness': 'Fullness',
  'pet.stats.happiness': 'Happiness',
  'pet.stats.health': 'Health',
  'rsip.type.policy': 'Policy',
  'rsip.type.habit': 'Habit',
  'rsip.type.reward': 'Reward',
  'rsip.type.penalty': 'Penalty',
  'rsip.type.ritual': 'Ritual',
  'rsip.type.goal': 'Goal',
  'rsip.type.trigger': 'Trigger',
  'rsip.type.reminder': 'Reminder',
  'counts.completion': '{count} completion',
  'counts.completions': '{count} completions',
  'counts.ruleAvailable': '{count} available rule',
  'counts.rulesAvailable': '{count} available rules',
  'counts.recycleItem': 'RECYCLE BIN • {count} ITEM',
  'counts.recycleItems': 'RECYCLE BIN • {count} ITEMS',
  'counts.ruleUsedOnce': 'Used {count} time',
  'counts.ruleUsedMany': 'Used {count} times',
  'counts.rulePreviouslyUsedOnce': 'Used {count} time',
  'counts.rulePreviouslyUsedMany': 'Used {count} times',
  'counts.entries': '{count}',
  'dashboard.hero.protocolDescription':
    'Built on the Chained Time-Delay Protocol (CTDP), using {sacredSeat}, {precedent}, and {timeDelay} to help you build powerful habit chains.',
  'dashboard.hero.sacredSeat': 'the Sacred Seat Principle',
  'dashboard.hero.precedent': 'the Precedent Principle',
  'dashboard.hero.timeDelay': 'the Linear Time-Delay Principle',
  'export.chainCountOne': 'You have {count} chain',
  'export.chainCountMany': 'You have {count} chains',
  'sessions.pauseResume.saveFailed':
    'Pause or resume was not saved. Please try again.',
  'chainEditor.description.title': 'Task description',
  'chainEditor.description.hint':
    'Describe what you will do and what success looks like',
  'chainEditor.description.placeholder':
    'What exactly will you do? e.g. Finish Part 1 of CS61A',
  'common.loading': 'Loading…',
  'common.back': 'Back',
  'chainEditor.editTitle': 'Edit chain',
  'chainEditor.createTitle': 'Create a new chain',
  'chainEditor.editSubtitle': 'EDIT CHAIN',
  'chainEditor.createSubtitle': 'CREATE CHAIN',
  'language.english': 'English',
  'language.chinese': 'Chinese',
  'settings.diagnostics.title': 'Local diagnostics',
  'settings.diagnostics.description':
    'Up to 200 error categories and timing measurements from the last 7 days stay on this device. No account details, task content, URLs, or raw errors are included. Nothing is sent automatically.',
  'settings.diagnostics.export': 'Export diagnostics',
  'settings.diagnostics.clear': 'Clear diagnostics',
  'settings.diagnostics.saved': 'Diagnostics exported.',
  'settings.diagnostics.failed': 'Export failed. Please try again.',
  'settings.diagnostics.cleared': 'Diagnostics cleared.',
  'settings.title': 'Personal Settings',
  'settings.button': 'Settings',
  'settings.language.title': 'Language',
  'settings.language.description': 'Choose the display language',
  'dashboard.hero.nextStep': 'Choose a chain and begin',
  'app.appShell.appShellView.initializing': 'Initializing…',
  'app.appShell.appShellView.initializingApplication':
    'INITIALIZING APPLICATION',
  'app.appShell.appShellView.skipToMainContent': 'Skip to main content',
  'app.appShell.appShellView.loadFailedTitle': 'Could not load your data',
  'app.appShell.appShellView.loadFailedDescription':
    'Nothing was changed. Editing stays disabled until your data loads, so a partial copy cannot overwrite it.',
  'app.appShell.appShellView.retryLoad': 'Try again',
  'app.appShell.appShellView.unknownTask': 'Unknown Task',
  'accountModal.usingLocalStorageNoAccountRequired':
    'Using local storage - no account required.',
  'accountModal.loadingAccount': 'Loading account...',
  'accountModal.retryLoadingUserInfo': 'Retry loading user info',
  'accountModal.retry': 'Retry',
  'accountModal.userInfoNotFound': 'User info not found',
  'accountModal.close': 'Close',
  'authForm.accountCreatedPleaseCheckYourEmailToConfirm':
    'Account created! Please check your email to confirm.',
  'authForm.signUpFailedCheckTheConsoleForDetailsThen':
    'Sign up failed. Check the console for details, then try again.',
  'authForm.signInFailedCheckTheConsoleForDetailsThen':
    'Sign in failed. Check the console for details, then try again.',
  'authForm.anUnexpectedErrorOccurredCheckTheConsoleForDetails':
    'An unexpected error occurred. Check the console for details.',
  'authForm.goBack': 'Go back',
  'authForm.createAccount': 'Create Account',
  'authForm.welcomeBack': 'Welcome Back',
  'authForm.startYourJourneyToMastery': 'Start your journey to mastery',
  'authForm.enterYourCredentialsToContinue':
    'Enter your credentials to continue',
  'authForm.email': 'Email',
  'authForm.enterYourEmail': 'Enter your email',
  'authForm.password': 'Password',
  'authForm.enterYourPassword': 'Enter your password',
  'authForm.hidePassword': 'Hide password',
  'authForm.showPassword': 'Show password',
  'authForm.signIn': 'Sign In',
  'authForm.alreadyHaveAnAccount': 'Already have an account?',
  'authForm.donTHaveAnAccount': "Don't have an account?",
  'authForm.switchToSignIn': 'Switch to sign in',
  'authForm.switchToSignUp': 'Switch to sign up',
  'authForm.signUp': 'Sign Up',
  'authForm.switchToLocalMode': 'Switch to local mode',
  'authForm.forgotPassword': 'Forgot password?',
  'authForm.resetPasswordTitle': 'Reset Password',
  'authForm.resetPasswordDescription':
    "Enter your account email and we'll send you a link to set a new password.",
  'authForm.sendResetLink': 'Send Reset Link',
  'authForm.resetLinkSent':
    'If an account exists for this email, a reset link is on its way. Open it in this browser to set a new password.',
  'authForm.resetLinkSentNative':
    'If an account exists for this email, a reset link is on its way. It opens Momentum in your web browser; set a new password there, then sign in here.',
  'authForm.resetRequestFailed':
    'Could not send the reset email. Please try again later.',
  'authForm.backToSignIn': 'Back to sign in',
  'authForm.emailLinkInvalid':
    'This email link is invalid or has expired. Please request a new one.',
  'passwordRecovery.title': 'Set a New Password',
  'passwordRecovery.description': 'Choose a new password for {email}.',
  'passwordRecovery.newPassword': 'New password',
  'passwordRecovery.confirmPassword': 'Confirm new password',
  'passwordRecovery.tooShort': 'Use at least {count} characters.',
  'passwordRecovery.mismatch': 'The two passwords do not match.',
  'passwordRecovery.save': 'Save New Password',
  'passwordRecovery.saved': 'Password updated.',
  'passwordRecovery.failed': 'Could not update the password. Please try again.',
  'passwordRecovery.skip': 'Skip for now',
  'accountDeletion.title': 'Delete Account',
  'accountDeletion.description':
    'Permanently deletes your cloud account and everything synced to it: chains, history, RSIP policies, points, and bets. This cannot be undone. Data kept only on this device, such as your pet and exception rules, is not affected.',
  'accountDeletion.exportHint':
    'Export a backup first if you might want this data later.',
  'accountDeletion.start': 'Delete account…',
  'accountDeletion.confirmEmailLabel': 'Type your email to confirm',
  'accountDeletion.passwordLabel': 'Current password',
  'accountDeletion.confirm': 'Permanently Delete',
  'accountDeletion.cancel': 'Cancel',
  'accountDeletion.deleting': 'Deleting…',
  'accountDeletion.wrongPassword':
    'The password is incorrect. Nothing was deleted.',
  'accountDeletion.unavailable':
    'Account deletion is not available on this server yet. Nothing was deleted.',
  'accountDeletion.signInAgain':
    'For your security, sign out, sign in again, and then delete the account. Nothing was deleted.',
  'accountDeletion.failed': 'Account deletion failed. Please try again.',
  'accountDeletion.deleted': 'Your account has been deleted.',
  'settings.errorReporting.title': 'Send error reports',
  'settings.errorReporting.description':
    'Sends crash details (error message, stack trace, app version, device type) to the developer through Sentry. Your account, email and saved data are not attached, though an error message may name the action that failed. Off by default.',
  'chainTags.section': 'Tags',
  'chainTags.sectionHint':
    'Group chains with your own tags. A chain can have several.',
  'chainTags.none': 'No tags yet',
  'chainTags.newTag': 'New tag',
  'chainTags.namePlaceholder': 'Tag name',
  'chainTags.colorLabel': 'Color',
  'chainTags.add': 'Add',
  'chainTags.cancel': 'Cancel',
  'chainTags.manage': 'Manage tags',
  'chainTags.close': 'Done',
  'chainTags.nameLabel': 'Name of {name}',
  'chainTags.deleteTag': 'Delete {name}',
  'chainTags.confirmDelete': 'Delete "{name}" from every chain?',
  'chainTags.confirm': 'Delete',
  'chainTags.colors.violet': 'Violet',
  'chainTags.colors.blue': 'Blue',
  'chainTags.colors.cyan': 'Cyan',
  'chainTags.colors.emerald': 'Green',
  'chainTags.colors.amber': 'Amber',
  'chainTags.colors.orange': 'Orange',
  'chainTags.colors.rose': 'Red',
  'chainTags.colors.pink': 'Pink',
  'chainTags.colors.slate': 'Gray',
  'chainTags.more': '+{count}',
  'chainTags.errors.emptyName': 'Enter a tag name.',
  'chainTags.errors.nameTooLong': 'Use at most {max} characters.',
  'chainTags.errors.duplicateName': 'A tag with this name already exists.',
  'chainTags.errors.saveFailed':
    'Could not save tags. They were reloaded; please try again.',
  'chainTags.saveFailedAfterChain':
    'The chain was saved, but its tags were not. Edit it to try again.',
  'chainTags.filter.label': 'Filter chains by tag',
  'chainTags.filter.all': 'All',
  'chainTags.filter.tagWithCount': '{name}, chains: {count}',
  'chainTags.filter.showing': 'Showing {shown} of {total}',
  'chainTags.filter.noMatches': 'No chains have these tags.',
  'chainTags.filter.clear': 'Show all chains',
  'dailyReminder.title': 'Daily reminder',
  'dailyReminder.subtitle': 'On this device only',
  'dailyReminder.toggle': 'Remind me every day',
  'dailyReminder.time': 'Reminder time',
  'dailyReminder.needsNotifications':
    'Turn on notifications in Settings to receive reminders.',
  'dailyReminder.webHint':
    'The web version reminds you only while this page is open.',
  'dailyReminder.notificationTitle': 'Time for "{chainName}"',
  'dailyReminder.notificationBody': 'Start at your sacred seat: {trigger}',
  'dailyReminder.notificationBodyPlain': 'Open Momentum to start.',
  'weeklyReview.title': 'This week',
  'weeklyReview.range': '{start} – {end}',
  'weeklyReview.completions': 'Completed',
  'weeklyReview.focus': 'Focus time',
  'weeklyReview.successRate': 'Success rate',
  'weeklyReview.activeDays': 'Active days',
  'weeklyReview.activeDaysValue': '{days}/7',
  'weeklyReview.lastWeek': 'Last week {value}',
  'weeklyReview.noValue': '—',
  'weeklyReview.hoursMinutes': '{hours}h {minutes}m',
  'weeklyReview.minutesOnly': '{minutes}m',
  'weeklyReview.chart': 'Completions per day',
  'weeklyReview.day': '{date}: {completions} completed, {focus} focused',
  'weeklyReview.daysSummary': '{completions} completions this week',
  'weeklyReview.topChains': 'Most completed',
  'weeklyReview.chainLine': '{completions} times · {focus}',
  'weeklyReview.deletedChain': 'Deleted chain',
  'chainDetail.hours.title': 'Focus hours',
  'chainDetail.hours.subtitle': 'Completions by time of day',
  'chainDetail.hours.bar':
    '{range}: {completions} completed, {failures} failed',
  'chainDetail.hours.summary':
    'Most often done between {range} ({completions} times)',
  'chainDetail.hours.empty': 'No completions yet',
  'chainDetail.streak.title': 'Streak trend',
  'chainDetail.streak.subtitle':
    'Last {count} records, from completion history',
  'chainDetail.streak.point': '{date}: streak {streak}',
  'chainDetail.streak.failedPoint': '{date}: failed, streak reset',
  'chainDetail.streak.summary': 'Best streak {best} · now {current}',
  'chainDetail.activity.title': 'Activity',
  'chainDetail.activity.subtitle': 'Last {weeks} weeks',
  'chainDetail.activity.summary':
    '{completions} completions on {days} days · longest run {streak} days',
  'chainDetail.activity.day':
    '{date}: {completions} completed, {failures} failed',
  'chainDetail.activity.less': 'Less',
  'chainDetail.activity.more': 'More',
  'focusMode.timerAnnouncement.remaining': '{minutes} minutes left',
  'focusMode.timerAnnouncement.lastMinute': 'Less than a minute left',
  'focusMode.timerAnnouncement.elapsed': '{minutes} minutes focused',
  'focusMode.sessionEndAlarm.title': 'Focus session complete',
  'focusMode.sessionEndAlarm.body':
    '"{chainName}" reached its planned time. Come back to record it.',
  'interruptedOperation.title': 'An unfinished save needs your decision',
  'interruptedOperation.description':
    "Momentum closed while saving, and this device's data changed afterwards, so that save cannot be finished safely. Export a backup of this device's data first, then continue with the current data. The unfinished change is dropped.",
  'interruptedOperation.export': "Export this device's data",
  'interruptedOperation.continue': 'Continue with current data',
  'interruptedOperation.exported': 'Backup saved.',
  'interruptedOperation.exportFailed': 'Could not save the backup. Try again.',
  'interruptedOperation.continueFailed':
    'Could not continue. Export a backup and contact support.',
  'remoteChanges.message': 'Your data changed on another device.',
  'remoteChanges.hint':
    'Reload to see the latest version. Unsaved edits on this screen will be lost.',
  'remoteChanges.reload': 'Reload',
  'remoteChanges.dismiss': 'Later',
  'tray.show': 'Show Momentum',
  'tray.quit': 'Quit',
  'authWrapper.authenticating': 'Authenticating…',
  'authWrapper.authenticatingVariant2': 'AUTHENTICATING',
  'auxiliaryJudgment.bookingRuleAdjudication': 'Booking rule adjudication',
  'auxiliaryJudgment.bookingRuleAdjudicationVariant2':
    'BOOKING RULE ADJUDICATION',
  'auxiliaryJudgment.itLooksLikeYourBehaviorDidNotMatchTheBooking':
    'It looks like your behavior didn’t match the booking commitment. Please describe what happened and choose how to handle it:',
  'auxiliaryJudgment.signal': 'Signal',
  'auxiliaryJudgment.completion': 'Completion',
  'auxiliaryJudgment.duration': 'Duration',
  'auxiliaryJudgment.chainAuxiliaryDurationMin': '{chainAuxiliaryDuration} min',
  'auxiliaryJudgment.userInterruptedBooking': 'User interrupted booking',
  'chunkLoadErrorBoundary.theAppWasUpdatedPleaseReload':
    'The app was updated. Please reload.',
  'chunkLoadErrorBoundary.theAppHitAnErrorPleaseReload':
    'The app hit an error. Please reload.',
  'chunkLoadErrorBoundary.aVersionMismatchWasDetectedThisUsuallyHappensAfter':
    'A version mismatch was detected. This usually happens after a deployment.',
  'chunkLoadErrorBoundary.theCurrentViewCannotContinueRenderingReloadUsuallyRecovers':
    'The current view cannot continue rendering. Reload usually recovers.',
  'chunkLoadErrorBoundary.reloadApp': 'Reload app',
  'dailyCheckin.loadingCheckInData': 'Loading check-in data...',
  'dailyCheckin.dailyCheckInUnavailable': 'Daily check-in unavailable',
  'dailyCheckin.toggleCheckIn': 'Toggle check-in',
  'dailyCheckin.dailyCheckIn': 'Daily Check-in',
  'dailyCheckin.refresh': 'Refresh',
  'dailyCheckin.checkInNow': 'Check in now',
  'dailyCheckin.checkingIn': 'Checking in...',
  'dailyCheckin.bestStreak': 'Best streak:',
  'dailyCheckin.days': 'days',
  'dailyCheckinDemo.demoMode': '🚀 Demo mode',
  'dailyCheckinDemo.dailyCheckIn10Points': 'Daily check-in +10 points',
  'dailyCheckinDemo.checkInDailyToEarn10PointsStreaksEarn':
    'Check in daily to earn 10 points. Streaks earn more rewards.',
  'dailyCheckinDemo.demoNotes': 'Demo notes',
  'dailyCheckinDemo.thisIsADemoVersionOfDailyCheckInTo':
    'This is a demo version of Daily Check-in. To use the real feature, configure Supabase env vars and run the database migrations. Once configured, this demo will be replaced automatically.',
  'deletedChainCard.currentStreak': 'CURRENT STREAK',
  'deletedChainCard.totalCompletions': 'TOTAL COMPLETIONS',
  'deletedChainCard.deleted': 'Deleted',
  'deletedChainCard.automaticallyDeletedAfter30Days':
    'Automatically deleted after 30 days',
  'deletedChainCard.restore': 'Restore',
  'deletedChainCard.delete': 'Delete',
  'importExportModalView.dataManagement': 'Data management',
  'importExportModalView.dataManagementVariant2': 'DATA MANAGEMENT',
  'importExportModalView.export': 'Export',
  'importExportModalView.import': 'Import',
  'importExportModalView.useSystemFilePicker': 'Use system file picker',
  'importUnitsModal.copy': 'Copy',
  'importUnitsModal.move': 'Move',
  'notificationToggle.systemNotifications': 'System notifications',
  'notificationToggle.toggleSystemNotifications': 'Toggle system notifications',
  'rsipView.rsipPolicyTree': 'Policy tree',
  'rsipView.rsipProcessCollaboration':
    'Add one small rule a day. Keep it and it grows stronger; break it and it goes to the library with every rule under it.',
  'rsipView.tree': 'Tree',
  'rsipView.library': 'Library',
  'rsipView.runs': 'Runs',
  'rsipView.insights': 'Insights',
  'rsip.rsipIntroCard.heading': 'How the policy tree works',
  'rsip.rsipIntroCard.stepWrite':
    'Write one concrete rule you can keep today, such as “phone on alarm-only after 22:30”. A rule that depends on another goes under it.',
  'rsip.rsipIntroCard.stepKeep':
    'Come back each day and mark it kept. 7 days in a row makes it Stable; 21 makes it Internalized.',
  'rsip.rsipIntroCard.stepBreak':
    'If you break it, mark a violation: it and the rules under it move to the library, where you can restore them and start again.',
  'rsip.rsipIntroCard.startFromTemplate': 'Start from a template:',
  'ruleItem.pauseOnly': 'Pause only',
  'ruleItem.earlyCompletionOnly': 'Early completion only',
  'ruleItem.neverUsed': 'Never used',
  'ruleItem.today': 'Today',
  'ruleItem.yesterday': 'Yesterday',
  'ruleSelectionDialog.failedToSelectRule': 'Failed to select rule',
  'ruleSelectionDialog.ruleNameCleanNameAlreadyExists':
    'Rule name "{cleanName}" already exists',
  'ruleSelectionDialog.failedToCreateRule': 'Failed to create rule',
  'themeToggle.toggleTheme': 'Toggle theme',
  'virtualizedChainList.taskChainsList': 'Task chains list',
  'accountModal.accountModalStorageSection.dataMode': 'Data mode',
  'accountModal.accountModalStorageSection.localModeWorksOfflineCloudModeEnablesSignInAnd':
    'Local mode works offline; cloud mode enables sign-in and multi-device sync',
  'accountModal.accountModalStorageSection.localMode': 'Local mode',
  'accountModal.accountModalStorageSection.cloudMode': 'Cloud mode',
  'accountModal.accountModalStorageSection.supabaseIsNotConfiguredSoOnlyLocalModeIs':
    'Supabase is not configured, so only local mode is available.',
  'accountModal.accountModalUserContent.account': 'Account',
  'accountModal.accountModalUserContent.created': 'Created',
  'accountModal.accountModalUserContent.lastSignIn': 'Last sign in',
  'accountModal.accountModalUserContent.firstSignIn': 'First sign in',
  'accountModal.accountModalUserContent.gamblingMode': 'Gambling mode',
  'accountModal.accountModalUserContent.betPointsOnTasksForExtraRewards':
    'Bet points on tasks for extra rewards',
  'accountModal.accountModalUserContent.toggleGamblingMode':
    'Toggle gambling mode',
  'accountModal.accountModalUserContent.enabledYouCanBetWhenStartingATask':
    'Enabled — you can bet when starting a task',
  'accountModal.accountModalUserContent.disabledBettingIsUnavailable':
    'Disabled — betting is unavailable',
  'accountModal.accountModalUserContent.dismissError': 'Dismiss error',
  'accountModal.accountModalUserContent.signOut': 'Sign out',
  'accountModal.accountModalUserContent.signingOut': 'Signing out...',
  'accountModal.useAccountModalController.failedToLoadUserInfoCheckTheConsoleFor':
    'Failed to load user info. Check the console for details, then try again.',
  'accountModal.useAccountModalController.failedToLoadUserInfo':
    'Failed to load user info',
  'accountModal.useAccountModalController.failedToLoadSettingsCheckTheConsoleForDetails':
    'Failed to load settings. Check the console for details, then try again.',
  'accountModal.useAccountModalController.failedToLoadSettings':
    'Failed to load settings',
  'accountModal.useAccountModalController.gamblingModeEnabled':
    'Gambling mode enabled',
  'accountModal.useAccountModalController.gamblingModeDisabled':
    'Gambling mode disabled',
  'accountModal.useAccountModalController.failedToUpdateSettingsCheckTheConsoleForDetails':
    'Failed to update settings. Check the console for details, then try again.',
  'accountModal.useAccountModalController.signOutFailedCheckTheConsoleForDetailsThen':
    'Sign out failed. Check the console for details, then try again.',
  'accountModal.useAccountModalController.signOutFailedPleaseTryAgain':
    'Sign out failed. Please try again.',
  'auxiliaryJudgment.auxiliaryJudgmentActions.markAsFailed': 'Mark as failed',
  'auxiliaryJudgment.auxiliaryJudgmentActions.allowPrecedent':
    'Allow (Precedent)',
  'auxiliaryJudgment.auxiliaryJudgmentActions.thisBehaviorIsAllowedUnderAnExistingRule':
    'This behavior is allowed under an existing rule',
  'auxiliaryJudgment.auxiliaryJudgmentActions.thisWillBeSavedAsANewExceptionFor':
    'This will be saved as a new exception for future bookings',
  'auxiliaryJudgment.auxiliaryJudgmentActions.cancelContinueBooking':
    'Cancel — continue booking',
  'auxiliaryJudgment.auxiliaryJudgmentActions.currentBookingExceptions':
    'Current booking exceptions:',
  'auxiliaryJudgment.auxiliaryRuleChoice.useAnExistingException':
    'Use an existing exception',
  'auxiliaryJudgment.auxiliaryRuleChoice.addANewException':
    'Add a new exception',
  'auxiliaryJudgment.auxiliaryRuleChoice.chooseAnApplicableException':
    'Choose an applicable exception:',
  'auxiliaryJudgment.auxiliaryRuleChoice.thisBehaviorIsAllowedYouMayEndTheBooking':
    'This behavior is allowed; you may end the booking.',
  'auxiliaryJudgment.auxiliaryRuleChoice.describeWhatHappened':
    'Describe what happened:',
  'auxiliaryJudgment.auxiliaryRuleChoice.eGForgotTheBookingGotInterruptedByAnUrgent':
    'e.g. Forgot the booking, got interrupted by an urgent issue, felt unwell, had a sudden schedule change, etc.',
  'auxiliaryJudgment.auxiliaryRuleChoice.thisRuleAlreadyExistsConsiderChoosingUseAn':
    '⚠️ This rule already exists. Consider choosing “Use an existing exception”.',
  'bettingModal.bettingFormSections.chain': 'Chain',
  'bettingModal.bettingFormSections.duration': 'Duration',
  'bettingModal.bettingFormSections.taskDurationMin': '{taskDuration} min',
  'bettingModal.bettingFormSections.available': 'Available',
  'bettingModal.bettingFormSections.betToday': 'Bet today',
  'bettingModal.bettingFormSections.betAmount': 'Bet amount',
  'bettingModal.bettingFormSections.enterPointsToBet': 'Enter points to bet',
  'bettingModal.bettingFormSections.quickBetAmountPoints':
    'Quick bet {amount} points',
  'bettingModal.bettingFormSections.betAllAvailablePointsPoints':
    'Bet all {availablePoints} points',
  'bettingModal.bettingFormSections.all': 'All',
  'bettingModal.bettingFormSections.rules': 'Rules',
  'bettingModal.bettingFormSections.ifCompleted11PayoutDoubleReturn':
    '• If completed: 1:1 payout (double return)',
  'bettingModal.bettingFormSections.ifFailedLoseTheBet':
    '• If failed: lose the bet',
  'bettingModal.bettingFormSections.onlyOneBetPerSession':
    '• Only one bet per session',
  'bettingModal.bettingFormSections.placingBet': 'Placing bet...',
  'bettingModal.bettingFormSections.notEnoughPoints': 'Not enough points',
  'bettingModal.bettingFormSections.confirmBet': 'Confirm bet',
  'bettingModal.bettingFormSections.cancelBet': 'Cancel bet',
  'bettingModal.bettingFormSections.cancel': 'Cancel',
  'bettingModal.bettingHeader.taskBet': 'Task bet',
  'bettingModal.bettingStates.loadingBettingData': 'Loading betting data...',
  'bettingModal.bettingStates.reloadData': 'Reload data',
  'bettingModal.bettingStates.reload': 'Reload',
  'bettingModal.bettingStates.betPlaced': 'Bet placed!',
  'bettingModal.betPlacementRules.enterABetAmount': 'Enter a bet amount',
  'bettingModal.betPlacementRules.enterAValidBetAmount':
    'Enter a valid bet amount',
  'bettingModal.betPlacementRules.betAmountMustBeAnInteger':
    'Bet amount must be an integer',
  'bettingModal.betPlacementRules.betAmountMustBeGreaterThan0':
    'Bet amount must be greater than 0',
  'bettingModal.betPlacementRules.notEnoughPointsAvailableAvailablePoints':
    'Not enough points. Available: {availablePoints}',
  'bettingModal.betPlacementRules.exceedsMaxSingleBetSettingsMaxSingleBet':
    'Exceeds max single bet: {settingsMaxSingleBet}',
  'bettingModal.betPlacementRules.exceedsDailyLimitSettingsDailyBetLimitUsedTodayTodayBetAmount':
    'Exceeds daily limit: {settingsDailyBetLimit} (used today: {todayBetAmount})',
  'bettingModal.useBetPlacementForm.bettingIsNotSupportedForTheCurrentStorage':
    'Betting is not supported for the current storage',
  'bettingModal.useBetPlacementForm.betFailed': 'Bet failed',
  'bettingModal.useBetPlacementForm.betFailedCheckTheConsoleForDetailsThenTry':
    'Bet failed. Check the console for details, then try again.',
  'bettingModal.useBettingModalData.failedToLoadDataCheckTheConsoleForDetails':
    'Failed to load data. Check the console for details, then try again.',
  'chainCard.chainCardView.viewDetailsChainName': 'View details: {chainName}',
  'chainCard.chainCardView.moreOptions': 'More options',
  'chainCard.chainCardView.deleteChain': 'Delete chain',
  'chainCard.chainCardView.signal': 'Signal: ',
  'chainCard.chainCardView.completeBeforeTimeRunsOut':
    'Complete before time runs out: ',
  'chainCard.chainCardView.completeBooking': 'Complete booking',
  'chainCard.chainCardView.interruptAdjudicate': 'Interrupt / Adjudicate',
  'chainCard.chainCardView.start': 'Start',
  'chainCard.chainCardView.schedule': 'Schedule',
  'chainCard.chainCardMetrics.firstTime': 'First time',
  'chainCard.chainCardMetrics.last': 'Last: ',
  'chainCard.chainCardMetrics.startFirstChain': 'Start first chain',
  'chainCard.chainCardMetrics.mainStreak': 'Main streak',
  'chainCard.chainCardMetrics.noBookingsYet': 'No bookings yet',
  'chainCard.chainCardMetrics.bookingStreak': 'Booking streak',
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
  'chainCard.useChainCard.minutesMin': '{minutes} min',
  'chainDetail.chainDetailDescription.taskDescription': 'TASK DESCRIPTION',
  'chainDetail.chainDetailExceptions.ruleHandbook': 'Rule handbook',
  'chainDetail.chainDetailExceptions.ruleHandbookVariant2': 'RULE HANDBOOK',
  'chainDetail.chainDetailExceptions.mainChainExceptions':
    'Main chain exceptions:',
  'chainDetail.chainDetailExceptions.bookingExceptions': 'Booking exceptions:',
  'chainDetail.chainDetailHeader.chainDetails': 'CHAIN DETAILS',
  'chainDetail.chainDetailHeader.edit': 'Edit',
  'chainDetail.chainDetailHistory.noCompletionRecordsYet':
    'No completion records yet',
  'chainDetail.chainDetailHistory.noCompletionRecordsYetVariant2':
    'NO COMPLETION RECORDS YET',
  'chainDetail.chainDetailHistory.completed': 'Completed',
  'chainDetail.chainDetailHistory.failed': 'Failed',
  'chainDetail.chainDetailHistory.notes': 'Notes',
  'chainDetail.chainDetailHistory.recentHistory': 'Recent history',
  'chainDetail.chainDetailHistory.recentHistoryVariant2': 'RECENT HISTORY',
  'chainDetail.chainDetailStats.mainStreak': 'Main streak',
  'chainDetail.chainDetailStats.bookingStreak': 'Booking streak',
  'chainDetail.chainDetailStats.trigger': 'Trigger',
  'chainDetail.chainDetailStats.duration': 'Duration',
  'chainDetail.chainDetailStats.totalCompletions': 'Total completions',
  'chainDetail.chainDetailStats.failures': 'Failures',
  'chainDetail.chainDetailStats.bookingFailures': 'Booking failures',
  'chainDetail.chainDetailStats.bookingSignal': 'Booking signal',
  'chainDetail.chainDetailStats.bookingDuration': 'Booking duration',
  'chainDetail.chainDetailStats.bookingCompletionTrigger':
    'Booking completion trigger',
  'chainDetail.chainDetailStats.successRate': 'Success rate',
  'chainDetail.deleteConfirmModal.theChainWillMoveToTheRecycleBinThese':
    'The chain will move to the recycle bin. These data will be kept and can be restored within 30 days:',
  'chainDetail.deleteConfirmModal.mainChain': 'Main chain',
  'chainDetail.deleteConfirmModal.streak': 'Streak: ',
  'chainDetail.deleteConfirmModal.completions': 'Completions: ',
  'chainDetail.deleteConfirmModal.failures': 'Failures: ',
  'chainDetail.deleteConfirmModal.booking': 'Booking',
  'chainDetail.deleteConfirmModal.exceptions': 'Exceptions: ',
  'chainDetail.deleteConfirmModal.history': 'History',
  'chainDetail.deleteConfirmModal.records': 'Records: ',
  'chainDetail.deleteConfirmModal.successRate': 'Success rate: ',
  'chainDetail.deleteConfirmModal.timeStats': 'Time stats',
  'chainDetail.deleteConfirmModal.rules': 'Rules',
  'chainDetail.deleteConfirmModal.bookingExceptions': 'Booking exceptions: ',
  'chainDetail.deleteConfirmModal.allSettings': 'All settings',
  'chainDetail.deleteConfirmModal.deleteChain': 'Delete chain?',
  'chainDetail.deleteConfirmModal.areYouSureYouWantToDeleteTheChain':
    'Are you sure you want to delete the chain "',
  'chainDetail.deleteConfirmModal.label': '"?',
  'chainDetail.deleteConfirmModal.delete': 'Delete',
  'chainEditor.chainEditorActions.createCopy': 'Create copy',
  'chainEditor.chainEditorActions.saveChanges': 'Save changes',
  'chainEditor.chainEditorActions.createChain': 'Create chain',
  'chainEditor.chainEditorActions.saveAsCopy': 'Save as copy',
  'chainEditor.chainEditorView.rsipIntegration': 'RSIP Integration',
  'chainEditor.chainEditorView.taskSideRsipLinks': 'Linked policies',
  'chainEditor.chainEditorView.configureLinksForThisTaskDirectlyInTheEditor':
    'Link this task to policies in your policy tree, for example to mark one as kept when you finish this task.',
  'chainEditor.chainEditorView.saveThisTaskFirstThenConfigureRsipLinksHere':
    'Save this task first, then configure RSIP links here.',
  'chainEditor.auxiliaryChainSettingsSection.auxiliaryBooking':
    'Auxiliary booking',
  'chainEditor.auxiliaryChainSettingsSection.configureBookingAndCompletionConditions':
    'Configure booking and completion conditions',
  'chainEditor.auxiliaryChainSettingsSection.bookingSignal': 'BOOKING SIGNAL',
  'chainEditor.auxiliaryChainSettingsSection.chooseABookingSignal':
    'Choose a booking signal',
  'chainEditor.auxiliaryChainSettingsSection.enterYourCustomBookingSignal':
    'Enter your custom booking signal',
  'chainEditor.auxiliaryChainSettingsSection.bookingDuration':
    'BOOKING DURATION',
  'chainEditor.auxiliaryChainSettingsSection.presetMin': '{preset} min',
  'chainEditor.auxiliaryChainSettingsSection.customDuration': 'Custom duration',
  'chainEditor.auxiliaryChainSettingsSection.customBookingDuration':
    'Custom booking duration',
  'chainEditor.auxiliaryChainSettingsSection.setHowLongTheBookingPhaseLasts':
    'Set how long the booking phase lasts',
  'chainEditor.auxiliaryChainSettingsSection.min': 'min',
  'chainEditor.auxiliaryChainSettingsSection.nextValueMin': '{nextValue} min',
  'chainEditor.auxiliaryChainSettingsSection.bookingCompletionCondition':
    'Booking completion condition',
  'chainEditor.auxiliaryChainSettingsSection.completionCondition':
    'COMPLETION CONDITION',
  'chainEditor.auxiliaryChainSettingsSection.eGOpenYourIdeSitAtYourDesk':
    'e.g. Open your IDE, sit at your desk',
  'chainEditor.auxiliaryChainSettingsSection.note': 'Note',
  'chainEditor.auxiliaryChainSettingsSection.thisIsTheActionYouMustCompleteDuringBookingUsually':
    'This is the action you must complete during booking—usually the main chain’s “Sacred Seat” trigger.',
  'chainEditor.basicInfoSection.basicInfo': 'Basic info',
  'chainEditor.basicInfoSection.setTheBasicDetailsOfThisChain':
    'Set the basic details of this chain',
  'chainEditor.basicInfoSection.chainName': 'Chain name',
  'chainEditor.basicInfoSection.giveYourChainAClearAndRecognizableName':
    'Give your chain a clear and recognizable name',
  'chainEditor.basicInfoSection.eGLearnPythonWorkout30MinutesDistractionFreeWriting':
    'e.g. Learn Python, Workout 30 minutes, Distraction-free writing',
  'chainEditor.basicInfoSection.groupMembership': 'Group membership',
  'chainEditor.basicInfoSection.thisTaskCurrentlyBelongsToAGroup':
    'This task currently belongs to a group',
  'chainEditor.basicInfoSection.duplicateThisTaskAndRemoveItFromTheGroup':
    'Duplicate this task and remove it from the group (original stays)',
  'chainEditor.basicInfoSection.copyOut': 'Copy out',
  'chainEditor.basicInfoSection.removeThisTaskFromTheGroup':
    'Remove this task from the group',
  'chainEditor.basicInfoSection.remove': 'Remove',
  'chainEditor.mainChainSettingsSection.mainChain': 'Main chain',
  'chainEditor.mainChainSettingsSection.configureTheMainTaskExecutionSettings':
    'Configure the main task execution settings',
  'chainEditor.mainChainSettings.minimumDurationSettings.whenEnabledThisTaskWillNotCountDownIn':
    'When enabled, this task will not count down. In Focus Mode, you can end it by tapping “Complete task”.',
  'chainEditor.mainChainSettings.minimumDurationSettings.minimumDuration':
    'Minimum duration',
  'chainEditor.mainChainSettings.minimumDurationSettings.formMinimumDurationMin':
    '{formMinimumDuration} min',
  'chainEditor.mainChainSettings.minimumDurationSettings.notSet': 'Not set',
  'chainEditor.mainChainSettings.minimumDurationSettings.customMinutes':
    'Custom minutes',
  'chainEditor.mainChainSettings.minimumDurationSettings.clear': 'Clear',
  'chainEditor.mainChainSettings.minimumDurationSettings.onceTheMinimumIsReachedYouCanCompleteEarly':
    'Once the minimum is reached, you can complete early.',
  'chainEditor.mainChainSettings.sacredSeatSettings.sacredSeat': 'Sacred Seat',
  'chainEditor.mainChainSettings.sacredSeatSettings.chooseAClearSignalThatStartsThisTask':
    'Choose a clear signal that starts this task',
  'chainEditor.mainChainSettings.sacredSeatSettings.chooseATrigger':
    'Choose a trigger',
  'chainEditor.mainChainSettings.sacredSeatSettings.enterYourCustomTrigger':
    'Enter your custom trigger',
  'chainEditor.mainChainSettings.taskDurationSettings.taskDuration':
    'Task duration',
  'chainEditor.mainChainSettings.taskDurationSettings.setAPracticalTimeBoundary':
    'Set a practical time boundary',
  'chainEditor.mainChainSettings.taskDurationSettings.noTimer': 'No timer',
  'chainEditor.mainChainSettings.taskDurationSettings.dragTheSliderOrUseKeyboardInputToSet':
    'Drag the slider or use keyboard input to set the duration',
  'chainEditor.mainChainSettings.taskDurationSettings.valueMin': '{value} min',
  'dailyCheckin.dailyCheckinShared.totalPoints': 'Total points',
  'dailyCheckin.dailyCheckinShared.streak': 'Streak',
  'dailyCheckin.dailyCheckinShared.totalCheckIns': 'Total check-ins',
  'dailyCheckin.dailyCheckinShared.checkedInToday': 'Checked in today',
  'dailyCheckin.dailyCheckinShared.comeBackTomorrowForMorePoints':
    'Come back tomorrow for more points!',
  'dashboard.dashboardChainsSection.yourTaskChains': 'Your Task Chains',
  'dashboard.dashboardChainsSection.chooseWhatYouWantToMoveForwardNow':
    'Choose what you want to move forward now',
  'dashboard.dashboardChainsSection.newChain': 'New Chain',
  'dashboard.dashboardChainsSection.newGroup': 'New Group',
  'dashboard.dashboardChainsSection.recycleBin': 'Recycle bin',
  'dashboard.dashboardChainsSection.data': 'Data',
  'dashboard.dashboardChainsSection.rsipTree': 'RSIP Tree',
  'dashboard.dashboardEmptyState.createYourFirstChain':
    'Create your first chain',
  'dashboard.dashboardEmptyState.aChainRepresentsATaskYouWantToKeep':
    'A chain represents a task you want to keep doing. Every successful completion grows your streak.',
  'dashboard.dashboardEmptyState.createChain': 'Create chain',
  'dashboard.dashboardHero.ctdpProtocol': 'CTDP Protocol',
  'dashboard.dashboardRecommendSection.streakAtRisk': 'Streak at risk!',
  'dashboard.dashboardRecommendSection.keepTheStreak': 'Keep the streak',
  'dashboard.dashboardRecommendSection.newChain': 'New chain',
  'dashboard.dashboardRecommendSection.todaySPicks': "Today's picks",
  'dashboard.dashboardRecommendSection.todaySPicksVariant2': "Today's picks",
  'dashboard.dashboardView.chooseYourDataMode': 'Choose your data mode',
  'dashboard.dashboardView.localModeIsTheDefaultYouCanAlsoConnect':
    'Local mode is the default. You can also connect Supabase for sign-in and multi-device sync.',
  'dashboard.dashboardView.continueWithLocalMode': 'Continue with local mode',
  'dashboard.dashboardView.connectCloudSync': 'Connect cloud sync',
  'focusMode.focusModeControls.pause': 'Pause',
  'focusMode.focusModeControls.complete': 'Complete',
  'focusMode.focusModeControls.completeEarly': 'Complete early',
  'focusMode.focusModeControls.pausedAutoResumeInResumeCountdownMinutesMResumeCountdownSecondsS':
    'Paused. Auto-resume in {resumeCountdownMinutes}m {resumeCountdownSeconds}s',
  'focusMode.focusModeControls.pausedForElapsedPauseTimeMinutesMElapsedPauseTimeSecondsS':
    'Paused for {elapsedPauseTimeMinutes}m {elapsedPauseTimeSeconds}s',
  'focusMode.focusModeControls.resume': 'Resume',
  'focusMode.focusModeControls.cancelAutoResume': 'Cancel auto-resume',
  'focusMode.focusModeView.holdToInterrupt': 'Hold to interrupt',
  'focusMode.focusSessionHeader.exitFullscreen': 'Exit fullscreen',
  'focusMode.focusSessionHeader.enterFullscreen': 'Enter fullscreen',
  'focusMode.focusSessionHeader.exitFullscreenEsc': 'Exit fullscreen (ESC)',
  'focusMode.focusSessionHeader.enterFullscreenF11': 'Enter fullscreen (F11)',
  'focusMode.focusTimerPanel.elapsed': 'Elapsed: ',
  'focusMode.focusTimerPanel.elapsedWholeMinutesMinSessionDurationMin':
    '{elapsedWholeMinutes} min / {sessionDuration} min',
  'focusMode.focusTimerPanel.needMinimumCountdownMinutesMMinimumCountdownSecondsSToReachTheMinimum':
    'Need {minimumCountdownMinutes}m {minimumCountdownSeconds}s to reach the minimum duration',
  'focusMode.focusTimerPanel.minimumDurationReachedChainMinimumDurationMinYouCanComplete':
    'Minimum duration reached ({chainMinimumDuration} min). You can complete the task.',
  'focusMode.interruptConfirmDialog.interruptTask': 'Interrupt task?',
  'focusMode.interruptConfirmDialog.interruptingWillFailTheTaskAndResetYourMain':
    'Interrupting will fail the task and reset your main streak to zero. Are you sure you want to interrupt?',
  'focusMode.interruptConfirmDialog.interrupt': 'Interrupt',
  'focusMode.useExceptionRuleFlow.cancelled': 'Cancelled',
  'focusMode.useExceptionRuleFlow.youCanContinueTheTaskOrChooseAnotherAction':
    'You can continue the task or choose another action.',
  'focusMode.useExceptionRuleOperations.unknownError': 'Unknown error',
  'focusMode.useExceptionRuleOperations.invalidRule': 'Invalid rule',
  'focusMode.useExceptionRuleOperations.appliedRuleRuleNameToPauseTheTask':
    'Applied rule "{ruleName}" to pause the task',
  'focusMode.useExceptionRuleOperations.appliedRuleRuleNameToCompleteTheTask':
    'Applied rule "{ruleName}" to complete the task early',
  'focusMode.useExceptionRuleOperations.success': 'Success',
  'focusMode.useExceptionRuleOperations.ruleNameCannotBeEmpty':
    'Rule name cannot be empty',
  'focusMode.useExceptionRuleOperations.ruleCreated': 'Rule created',
  'focusMode.useExceptionRuleOperations.ruleResultRuleNameHasBeenCreatedAndApplied':
    'Rule "{resultRuleName}" has been created and applied',
  'focusMode.useExceptionRuleOperations.notes': 'Notes',
  'groupCard.groupCard.viewDetailsGroupName': 'View details: {groupName}',
  'groupCard.groupCard.deleteGroup': 'Delete group',
  'groupCard.groupCardActions.startNext': 'Start next',
  'groupCard.groupCardSummary.progress': 'Progress',
  'groupCard.groupCardSummary.tasks': 'Tasks',
  'groupCard.groupCardSummary.groupStreak': 'Group streak',
  'groupCard.groupDeleteConfirmDialog.deleteGroup': 'Delete group?',
  'groupCard.groupDeleteConfirmDialog.areYouSureYouWantToDeleteTheGroup':
    'Are you sure you want to delete the group "',
  'groupCard.groupDeleteConfirmDialog.thisWillDeleteTheEntireGroupAndAllChild':
    'This will delete the entire group and all child tasks:',
  'groupView.groupOverview.groupOverview': 'Group overview',
  'groupView.groupOverview.groupChildrenCountUnits':
    '{groupChildrenCount} units',
  'groupView.groupOverview.completed': 'completed',
  'groupView.groupOverview.timeExpired': 'Time expired',
  'groupView.groupOverview.timeLimit': 'Time limit',
  'groupView.groupOverview.thisGroupHasExpiredProgressWillBeClearedPlease':
    'This group has expired. Progress will be cleared. Please restart the group.',
  'groupView.groupUnitList.units': 'Units',
  'groupView.groupUnitList.nextUp': 'Next up: ',
  'groupView.groupUnitList.thisGroupHasNoUnitsYet':
    'This group has no units yet',
  'groupView.groupUnitList.addYourFirstUnit': 'Add your first unit',
  'groupView.groupViewHeader.cycles': 'cycles',
  'groupView.groupViewHeader.addUnit': 'Add unit',
  'groupView.groupViewHeader.importUnits': 'Import units',
  'groupView.groupViewHeader.editGroup': 'Edit group',
  'groupView.groupViewHeader.startNewCycle': 'Start new cycle',
  'groupView.repeatCountModal.setRepeatCount': 'Set repeat count',
  'groupView.repeatCountModal.repeatCount199': 'Repeat count (1-99)',
  'groupView.repeatCountModal.setHowManyTimesThisUnitMustBeRepeated':
    'Set how many times this unit must be repeated in the group',
  'groupView.repeatCountModal.decrease': 'Decrease repeat count',
  'groupView.repeatCountModal.increase': 'Increase repeat count',
  'groupView.repeatCountModal.save': 'Save',
  'groupView.unitCard.viewTaskUnitName': 'View task: {unitName}',
  'groupView.unitCard.next': 'Next',
  'groupView.unitCard.completions': 'Completions',
  'groupView.unitCard.bookings': 'Bookings',
  'groupView.unitCard.moveUp': 'Move up',
  'groupView.unitCard.moveDown': 'Move down',
  'groupView.unitCard.editUnit': 'Edit unit',
  'groupView.unitCard.deleteUnit': 'Delete unit',
  'groupView.unitCard.start': 'Start',
  'groupView.unitCard.setRepeatCountCurrentCurrentRepeatCount':
    'Set repeat count (current: {currentRepeatCount})',
  'importExportModal.exportTab.exportYourData': 'Export your data',
  'importExportModal.exportTab.exportSavesAllYourCurrentDataIncludingChainsStats':
    'Export saves all your current data, including chains, stats, extended RSIP data, pet state, and exception rules.',
  'importExportModal.exportTab.chainConfigStats': 'Chain config & stats',
  'importExportModal.exportTab.completionHistory': 'Completion history',
  'importExportModal.exportTab.fullRsipDataset': 'Full RSIP dataset',
  'importExportModal.exportTab.petState': 'Pet state',
  'importExportModal.exportTab.exceptionRules': 'Exception rules',
  'importExportModal.exportTab.exportAsJson': 'Export as JSON',
  'importExportModal.exportTab.exportFailed':
    'Export failed. No file was saved; please try again.',
  'importExportModal.importFields.importData': 'Import data',
  'importExportModal.importFields.importAddsNewDataToYourSystemIncludingChains':
    'Import adds new data to your system, including chains, extended RSIP data, pet state, and exception rules. Imported chains get new IDs and will not overwrite existing data.',
  'importExportModal.importFields.chainsNewIds': 'Chains (new IDs)',
  'importExportModal.importFields.rsipNodesExtendedRecords':
    'RSIP nodes & extended records',
  'importExportModal.importFields.petStateOverwriteOnImport':
    'Pet state (overwrite on import)',
  'importExportModal.importFields.exceptionRulesSkipDuplicates':
    'Exception rules (skip duplicates)',
  'importExportModal.importFields.makeSureTheJsonFileWasExportedFromMomentum':
    'Make sure the JSON file was exported from Momentum',
  'importExportModal.importFields.chooseAFile': 'Choose a file',
  'importExportModal.importFields.chooseAFileToImport':
    'Choose a file to import',
  'importExportModal.importFields.orPasteJsonManually':
    'Or paste JSON manually',
  'importExportModal.importFields.pasteTheJsonExportedFromMomentum':
    'Paste the JSON exported from Momentum...',
  'importExportModal.importFields.jsonData': 'JSON data',
  'importExportModal.importFields.preserveStatisticsStreaksCompletionsEtc':
    'Preserve statistics (streaks, completions, etc.)',
  'importExportModal.importFields.preserveStatistics': 'Preserve statistics',
  'importExportModal.importFields.preserveOriginalTimestampsCreatedAtCompletedAtEtc':
    'Preserve original timestamps (createdAt, completedAt, etc.)',
  'importExportModal.importFields.preserveOriginalTimestamps':
    'Preserve original timestamps',
  'importExportModal.importFields.importCompletionHistory':
    'Import completion history',
  'importExportModal.importFields.importOptions': 'Import options',
  'importExportModal.importFields.safeImport': 'Safe import',
  'importExportModal.importFields.importedDataIsAutomaticallyAssociatedWithYourAccount':
    '• Imported data is automatically associated with your account',
  'importExportModal.importFields.idConflictsAreResolvedAutomaticallyWithNewUnique':
    '• ID conflicts are resolved automatically with new unique IDs',
  'importExportModal.importFields.importSessionsExpireAutomaticallyAfter30Minutes':
    '• Import sessions expire automatically after 30 minutes',
  'importExportModal.importStatusControls.verifyingYourAccount':
    'Verifying your account...',
  'importExportModal.importStatusControls.creatingASafeImportSession':
    'Creating a safe import session...',
  'importExportModal.importStatusControls.importingDataSafely':
    'Importing data safely...',
  'importExportModal.importStatusControls.importSuccessfulTheChainsHaveBeenAdded':
    'Import successful! The chains have been added.',
  'importExportModal.importStatusControls.importFailed': 'Import failed',
  'importExportModal.importStatusControls.verifying': 'Verifying...',
  'importExportModal.importStatusControls.creatingSession':
    'Creating session...',
  'importExportModal.importStatusControls.importing': 'Importing...',
  'importExportModal.importStatusControls.importData': 'Import data',
  'importExportModal.importStatusControls.importDataVariant2': 'Import data',
  'importExportModal.useImportWorkflow.invalidImportFormatPleaseMakeSureYouUploadedA':
    'Invalid import format: please make sure you uploaded a valid JSON file.',
  'importExportModal.useImportWorkflow.importFailedUnknownError':
    'Import failed: unknown error',
  'importExportModal.useImportWorkflow.authenticationFailedPleaseMakeSureYouAreSignedIn':
    'Authentication failed: please make sure you are signed in and try importing again.',
  'importExportModal.useImportWorkflow.invalidImportFormatNoValidChainsFoundPleaseMake':
    'Invalid import format: no valid chains found. Please make sure this file was exported from Momentum.',
  'importExportModal.useImportWorkflow.importFailedDetail':
    'Import failed: {detail}',
  'importExportModal.useImportWorkflow.importFailedCheckTheConsoleForDetailsThenTry':
    'Import failed. Check the console for details, then try again.',
  'importExportModal.useImportWorkflow.authenticationFailedPleaseMakeSureYouAreSignedInVariant2':
    'Authentication failed. Please make sure you are signed in and try importing again.',
  'importUnitsModal.importUnitOption.selectUnitUnitName':
    'Select unit: {unitName}',
  'importUnitsModal.importUnitsModalView.importUnits': 'Import units',
  'importUnitsModal.importUnitsModalView.selectUnitsToCopyOrMoveIntoThisGroup':
    'Select units to copy or move into this group',
  'importUnitsModal.importUnitsModalView.importMode': 'Import mode',
  'importUnitsModal.importUnitsModalView.createACopyInTheGroupKeepTheOriginal':
    'Create a copy in the group; keep the original unit independent',
  'importUnitsModal.importUnitsModalView.moveTheUnitIntoTheGroupItWillNo':
    'Move the unit into the group; it will no longer appear independently',
  'importUnitsModal.importUnitsModalView.searchUnits': 'Search units',
  'importUnitsModal.importUnitsModalView.searchUnitsVariant2':
    'Search units...',
  'importUnitsModal.importUnitsModalView.noImportableUnitsFound':
    'No importable units found',
  'importUnitsModal.importUnitsModalView.tryAdjustingYourSearch':
    'Try adjusting your search',
  'importUnitsModal.importUnitsModalView.allUnitsAreAlreadyInAGroup':
    'All units are already in a group',
  'importUnitsModal.importUnitsModalView.import': 'Import',
  'mobile.mobileBottomNav.home': 'Home',
  'mobile.mobileBottomNav.focus': 'Focus',
  'mobile.mobileBottomNav.rsip': 'RSIP',
  'mobile.mobileBottomNav.bottomNavigation': 'Bottom navigation',
  'pet.petCreationDialog.pleaseEnterAPetName': 'Please enter a pet name',
  'pet.petCreationDialog.nameCannotExceed20Characters':
    'Name cannot exceed 20 characters',
  'pet.petCreationDialog.adoptYourPet': 'Adopt Your Pet',
  'pet.petCreationDialog.giveYourNewCompanionAName':
    'Give your new companion a name!',
  'pet.petCreationDialog.petName': 'Pet name...',
  'pet.petCreationDialog.petNameVariant2': 'Pet name',
  'pet.petCreationDialog.maybeLater': 'Maybe Later',
  'pet.petCreationDialog.adopt': 'Adopt',
  'pet.petCreationDialog.completeTasksToFeedYourPetAndHelpIt':
    'Complete tasks to feed your pet and help it grow!',
  'pet.widget.petWidget.adoptAPet': 'Adopt a pet',
  'pet.widget.petWidget.adoptAPetVariant2': 'Adopt a pet',
  'pet.widget.petWidget.nameYourNewCompanion': 'Name your new companion',
  'pet.widget.petWidget.expandPet': 'Expand pet',
  'pet.widget.petWidget.dragToMovePet': 'Drag to move pet',
  'pet.widget.petWidget.dragToMove': 'Drag to move',
  'pet.widget.petWidget.minimize': 'Minimize',
  'pet.widget.petWidget.feed': 'Feed',
  'pet.widget.petWidget.feeding': 'Feeding...',
  'pet.widget.usePetWidgetController.fedFullnessResultHungerReduced':
    'Fed! Fullness +{resultHungerReduced}',
  'pet.widget.usePetWidgetController.petIsAlreadyFull': 'Pet is already full~',
  'pet.widget.usePetWidgetController.welcomeName': 'Welcome {name}!',
  'recycleBinModal.bulkActionsBar.clearSelection': 'Clear selection',
  'recycleBinModal.bulkActionsBar.selectAll': 'Select all',
  'recycleBinModal.bulkActionsBar.restoreSelected': 'Restore selected',
  'recycleBinModal.bulkActionsBar.deletePermanently': 'Delete permanently',
  'recycleBinModal.confirmDialog.confirmRestore': 'Confirm restore',
  'recycleBinModal.confirmDialog.confirmPermanentDeletion':
    'Confirm permanent deletion',
  'recycleBinModal.confirmDialog.restoreTheFollowingShowConfirmDialogChainIdsCountChainSShowConfirmDialogChainNames':
    'Restore the following {showConfirmDialogChainIdsCount} chain(s)?\n\n{showConfirmDialogChainNames}',
  'recycleBinModal.confirmDialog.permanentlyDeleteTheFollowingShowConfirmDialogChainIdsCountChainSShowConfirmDialogChainNamesThis':
    'Permanently delete the following {showConfirmDialogChainIdsCount} chain(s)?\n\n{showConfirmDialogChainNames}\n\n⚠️ This cannot be undone. All data will be permanently deleted!',
  'recycleBinModal.emptyState.recycleBinIsEmpty': 'Recycle bin is empty',
  'recycleBinModal.emptyState.deletedChainsAppearHereYouCanRestoreThemOr':
    'Deleted chains appear here. You can restore them or delete them permanently.',
  'recycleBinModal.loadingState.loading': 'Loading…',
  'recycleBinModal.operations.restoredChainIdsCountChainSTookDurationMs':
    'Restored {chainIdsCount} chain(s) (took {duration}ms)',
  'recycleBinModal.operations.restoreFailedSafeDetail':
    'Restore failed: {safeDetail}',
  'recycleBinModal.operations.restoreFailedCheckTheConsoleForDetailsThenTry':
    'Restore failed. Check the console for details, then try again.',
  'recycleBinModal.operations.someChainsMayNotHaveBeenRestoredPleaseCheck':
    'Some chains may not have been restored. Please check the dashboard. If needed, refresh the page.',
  'recycleBinModal.operations.permanentlyDeletedChainIdsCountChainSTookDurationMs':
    'Permanently deleted {chainIdsCount} chain(s) (took {duration}ms)',
  'recycleBinModal.operations.permanentDeleteFailedSafeDetail':
    'Permanent delete failed: {safeDetail}',
  'recycleBinModal.operations.permanentDeleteFailedCheckTheConsoleForDetailsThen':
    'Permanent delete failed. Check the console for details, then try again.',
  'recycleBinModal.timeFormat.justNow': 'just now',
  'recycleBinModal.useRecycleBinModal.failedToLoadRecycleBinPleaseTryAgain':
    'Failed to load recycle bin. Please try again.',
  'recycleBinModal.useRecycleBinModal.operationFailedSafeDetail':
    'Operation failed: {safeDetail}',
  'recycleBinModal.useRecycleBinModal.operationFailedCheckTheConsoleForDetailsThenTry':
    'Operation failed. Check the console for details, then try again.',
  'rsip.rsipCanvasView.stopTimer': 'Stop timer',
  'rsip.rsipCanvasView.stopTheTimer': 'Stop the timer?',
  'rsip.rsipCanvasView.stop': 'Stop',
  'rsip.rsipControls.zoomIn': 'Zoom in',
  'rsip.rsipControls.zoomOut': 'Zoom out',
  'rsip.rsipControls.fitToContent': 'Fit to content',
  'rsip.rsipFilters.filterByType': 'Filter by type:',
  'rsip.rsipFilters.clear': 'Clear',
  'rsip.rsipForm.parentOptionalEmptyNewBranch': 'Under which policy (optional)',
  'rsip.rsipForm.noParentCreateNewRoot': 'None: put it at the top level',
  'rsip.rsipForm.policyTitle': 'Policy title',
  'rsip.rsipForm.eGStartShoweringWithin15MinutesOfGettingHome':
    'e.g. Start showering within 15 minutes of getting home',
  'rsip.rsipForm.rule': 'Rule',
  'rsip.rsipForm.eGStartA15MinuteTimerWhenHomeEnterThe':
    'e.g. Start a 15-minute timer when home; enter the bathroom before it ends',
  'rsip.rsipForm.enableTimer': 'Enable timer',
  'rsip.rsipForm.timerMinutes': 'Timer minutes',
  'rsip.rsipForm.nodeType': 'Type',
  'rsip.rsipForm.policyGroup': 'Policy group',
  'rsip.rsipForm.noGroup': 'No group',
  'rsip.rsipForm.newGroup': 'New group',
  'rsip.rsipForm.passivePolicy': 'Passive policy',
  'rsip.rsipForm.moreSettings': 'More settings: timer, passive, type, group',
  'rsip.rsipForm.summaryTimer': 'Timer {minutes} min',
  'rsip.rsipForm.timerHint':
    'Adds a start button to the card, for rules like “within 15 minutes of getting home”.',
  'rsip.rsipForm.passiveHint':
    'Kept by your surroundings rather than effort, such as a phone that silences itself at 22:30.',
  'rsip.rsipForm.typeHint':
    'Only changes the icon and colour, and lets you filter the tree.',
  'rsip.rsipForm.groupHint':
    'Optional. Policies in a group share a violation allowance; past it, the whole group goes to the library.',
  'rsip.rsipForm.groupOption': '{title} ({remaining} violations left)',
  'rsip.rsipForm.multiplePerDayIsEnabledYouCanAddMore':
    'Free mode: you can keep adding.',
  'rsip.rsipForm.addAtMostOnePolicyPerDay':
    'Strict mode: one new policy a day.',
  'rsip.rsipForm.youCanAddToday': 'You can add one today.',
  'rsip.rsipForm.alreadyAddedTodayTryAgainTomorrow':
    'You added one today. Come back tomorrow.',
  'rsip.rsipForm.addPolicy': 'Add policy',
  'rsip.rsipinsightsPanel.nA': '—',
  'rsip.rsipinsightsPanel.up': 'Up',
  'rsip.rsipinsightsPanel.down': 'Down',
  'rsip.rsipinsightsPanel.flat': 'Flat',
  'rsip.rsipinsightsPanel.insufficientData': 'Insufficient data',
  'rsip.rsipinsightsPanel.high': 'High',
  'rsip.rsipinsightsPanel.medium': 'Medium',
  'rsip.rsipinsightsPanel.low': 'Low',
  'rsip.rsipinsightsPanel.activePolicies': 'Policies in the tree',
  'rsip.rsipinsightsPanel.14dSuccessRate': 'Kept rate, last 14 days',
  'rsip.rsipinsightsPanel.successCounts': 'Kept {kept} · broken {broken}',
  'rsip.rsipinsightsPanel.noRecords': 'Nothing recorded in the last 14 days',
  'rsip.rsipinsightsPanel.passiveCoverage': 'Passive policies',
  'rsip.rsipinsightsPanel.reinforcementCoverage': 'Reinforced policies',
  'rsip.rsipinsightsPanel.maxNodeTrend': 'Tree size, run to run',
  'rsip.rsipinsightsPanel.runDurationTrend': 'Run length, run to run',
  'rsip.rsipinsightsPanel.collapsesIn14Days': 'Runs ended in the last 14 days',
  'rsip.rsipinsightsPanel.ruralFirstCandidateQueue':
    'Easy wins to lock in first',
  'rsip.rsipinsightsPanel.ruralFirstExplain':
    'Policies that cost little to break and that you rarely break. Make these solid before taking on the hard ones (“surround the cities from the countryside”).',
  'rsip.rsipinsightsPanel.noLowCostCandidatesDetectedYet':
    'None yet. Keep marking your policies each day.',
  'rsip.rsipinsightsPanel.recommendationAssistant': 'Suggestions',
  'rsip.rsipinsightsPanel.noRecommendationYetContinueExecutionToCollectMoreSignal':
    'No suggestions yet. They appear as you keep marking your policies.',
  'rsip.rsipNodeCard.cancelReparent': 'Cancel move',
  'rsip.rsipNodeCard.changeParent': 'Move under another policy',
  'rsip.rsipNodeCard.edit': 'Edit',
  'rsip.rsipNodeCard.editHint':
    'Edit the wording, timer or type, or delete a policy created by mistake',
  'rsip.rsipNodeCard.violate': 'Violate',
  'rsip.rsipNodeCard.violateHint':
    'I broke this rule: record a violation (the policy and its branch move to the policy library)',
  'rsip.rsipNodeCard.daysToNext': '{days} days to next',
  'rsip.rsipNodeCard.kept': 'Kept',
  'rsip.rsipNodeCard.keptHint': 'Record that you kept this today',
  'rsip.rsipNodeCard.keptToday': 'Kept today',
  'rsip.rsipNodeCard.violatedToday': 'Broken today',
  'rsip.rsipTodayList.heading': "Today's policies",
  'rsip.rsipTodayList.summary': '{pending} left to mark · {kept} kept',
  'rsip.rsipTodayList.allDone':
    'Everything is marked for today. See you tomorrow.',
  'rsip.rsipTodayList.kept': 'Kept it today',
  'rsip.rsipTodayList.violationAbsorbed':
    'Reinforced ×{level}: a violation uses up one layer and the policy stays.',
  'rsip.rsipTodayList.violationRemovesBranch':
    'A violation removes this and {count} other policies.',
  'rsip.rsipTodayList.violationRemovesOne': 'A violation removes this policy.',
  'rsip.rsipTodayList.reinforce': 'Reinforce +1',
  'rsip.rsipTodayList.reinforcementHint':
    'Reinforcement: a violation uses up a layer instead of removing the policy.',
  'rsip.rsipPolicyLibrary.policyLibrary': 'Policy Library',
  'rsip.rsipPolicyLibrary.noArchivedPoliciesYetRemovedNodesWillBeStored':
    'The library is empty. Policies removed by a violation are kept here, and you can restore them any time.',
  'rsip.rsipPolicyLibrary.archivedEntriesPreserveInternalizationProgressAndCanBeRestored':
    'Policies removed by a violation. A restored policy starts again at New, and keeps the days you have kept it so far.',
  'rsip.rsipPolicyLibrary.restoreAsNewRoot': 'Top level',
  'rsip.rsipPolicyLibrary.originalParent': 'Original place: {title}',
  'rsip.rsipPolicyLibrary.originalParentGone':
    'It used to sit under “{title}”, which is no longer in the tree, so it restores to the top level by default.',
  'rsip.rsipPolicyLibrary.restoreTo': 'Restore to',
  'rsip.rsipPolicyLibrary.restored':
    'Restored “{title}”. It starts again at New.',
  'rsip.rsipRunHistory.runHistory': 'Run History',
  'rsip.rsipRunHistory.noCollapseRecordsYetSignificantRollbacksWillBeRecorded':
    'No run has ended yet.',
  'rsip.rsipRunHistory.explain':
    'A run lasts from the start of your tree until you break a top-level policy, a group goes past its allowed violations, or the tree is emptied. Breaking a policy that sits under another one does not end the run.',
  'rsip.rsipRunHistory.current': 'Run #{number} in progress · day {days}',
  'rsip.rsipRunHistory.totalRuns': 'Total runs',
  'rsip.rsipRunHistory.longestDuration': 'Longest duration',
  'rsip.rsipRunHistory.avgPeakNodes': 'Avg. most policies per run',
  'rsip.rsipRunHistory.inProgress': 'In progress',
  'rsip.rsipRunHistory.collapseReason': 'Ended by:',
  'rsip.rsipSplitModeSection.sleepTemplate': 'Sleep template',
  'rsip.rsipSplitModeSection.exerciseTemplate': 'Exercise template',
  'rsip.rsipSplitModeSection.dietTemplate': 'Diet template',
  'rsip.rsipSplitModeSection.heading': 'Break a big goal into small policies',
  'rsip.rsipSplitModeSection.explain':
    'Start from a template or write your own. Each one should be a concrete action you can finish today.',
  'rsip.rsipSplitModeSection.templates': 'Templates:',
  'rsip.rsipSplitModeSection.goalLabel': 'Goal',
  'rsip.rsipSplitModeSection.rowTitleLabel': 'Policy {number} title',
  'rsip.rsipSplitModeSection.rowRuleLabel': 'Policy {number} rule',
  'rsip.rsipSplitModeSection.removeRow': 'Remove policy {number}',
  'rsip.rsipSplitModeSection.goesUnder':
    'These go under “{title}”, the parent chosen in the form above.',
  'rsip.rsipSplitModeSection.goesTopLevel':
    'These go at the top level. To put them under a policy, choose a parent in the form above.',
  'rsip.rsipSplitModeSection.strictKeepOne':
    'Strict mode adds one policy a day. Keep one row now and add the others on the following days.',
  'rsip.rsipSplitModeSection.addThese': 'Add to the tree ({count})',
  'rsip.rsipSplitModeSection.goalEGSleepEarlyAndWakeEarly':
    'Goal, e.g. Sleep early and wake early',
  'rsip.rsipSplitModeSection.addSubPolicy': 'Add sub-policy',
  'rsip.rsipSplitModeSection.subPolicyTitle': 'Sub-policy title',
  'rsip.rsipSplitModeSection.subPolicyRule': 'Sub-policy rule',
  'rsip.rsipSplitModeSection.passive': 'Passive',
  'rsip.rsipTaskLinkConfirmationDialog.confirmTaskIntegration':
    'Confirm task integration',
  'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsViolatedThisMay':
    "Record a violation of “{nodeTitle}”? It and the policies under it may move to the library, and it uses up its group's allowed violations.",
  'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsExecutedToday':
    'Mark “{nodeTitle}” as kept today?',
  'rsip.rsipTaskLinkConfirmationDialog.confirm': 'Confirm',
  'rsip.rsipTaskLinkPanel.rsipTaskIntegration': 'Link tasks and policies',
  'rsip.rsipTaskLinkPanel.taskEventsCanAutoUpdateRsipRsipTaskActionsDefaultTo':
    'Let tasks and policies move each other along. For example, finishing a focus task can mark the matching policy as kept.',
  'rsip.rsipTaskLinkPanel.taskRsip': 'Task updates a policy',
  'rsip.rsipTaskLinkPanel.rsipTask': 'Policy prompts a task',
  'rsip.rsipTaskLinkPanel.direction': 'Which side starts it',
  'rsip.rsipTaskLinkPanel.needsTasks':
    'Once you have a task, you can set it to mark a policy as kept when you finish it.',
  'rsip.rsipTaskLinkPanel.needsPolicies':
    'Add a policy first; then you can link it to a task here.',
  'rsip.rsipTree.noPoliciesYetAddOneFromTheFormAbove':
    'No policies yet. Add one from the form above.',
  'rsip.rsipTree.cannotChooseThisNodeAsParentWouldCreateA':
    "It can't go under a policy that sits below it.",
  'rsip.rsipTree.selectANewParent': 'Choose where it goes',
  'rsip.rsipTree.moving': 'Moving: ',
  'rsip.rsipTree.tapANodeToSetAsParentOr':
    '. Tap a policy to put it under that one, or move it to the top level.',
  'rsip.rsipTree.makeRoot': 'Top level',
  'rsip.rsipTree.canvasHint': 'Drag to pan · Ctrl/⌘ + scroll or pinch to zoom',
  'rsip.rsipNodeEditDialog.title': 'Edit policy',
  'rsip.rsipNodeEditDialog.save': 'Save',
  'rsip.rsipNodeEditDialog.close': 'Close',
  'rsip.rsipNodeEditDialog.required': 'Title and rule are both required.',
  'rsip.rsipNodeEditDialog.ruleChangeResets':
    'Strict mode: a new rule is a new commitment. Saving sends this policy back to New, with its streak and reinforcement cleared.',
  'rsip.rsipNodeEditDialog.saveFailed': 'Could not save. Try again.',
  'rsip.rsipNodeEditDialog.mistakeHeading': 'Created by mistake?',
  'rsip.rsipNodeEditDialog.mistakeExplain':
    'Deleting removes the policy without recording a violation or keeping it in the policy library. If you broke the rule, use Violate on the card instead.',
  'rsip.rsipNodeEditDialog.delete': 'Delete this policy',
  'rsip.rsipNodeEditDialog.confirmDeleteSingle':
    'Permanently delete “{title}”? This cannot be undone.',
  'rsip.rsipNodeEditDialog.confirmDeleteWithChildren':
    'Permanently delete “{title}” and the {count} policies under it? This cannot be undone.',
  'rsip.rsipNodeEditDialog.confirmDelete': 'Delete permanently',
  'rsip.rsipNodeEditDialog.deleteFailed': 'Could not delete. Try again.',
  'rsip.rsipGroupDialog.title': 'New policy group',
  'rsip.rsipGroupDialog.explain':
    'Group policies that depend on each other. The group can absorb a set number of violations; once a violation goes past that, every policy in the group moves to the library together.',
  'rsip.rsipGroupDialog.name': 'Group name',
  'rsip.rsipGroupDialog.namePlaceholder': 'e.g. Sleep',
  'rsip.rsipGroupDialog.icon': 'Icon',
  'rsip.rsipGroupDialog.tolerance': 'Violations allowed',
  'rsip.rsipGroupDialog.toleranceHint':
    'The first {count} policies of this group lost to violations go to the library one by one. The next one takes the whole group with it.',
  'rsip.rsipGroupDialog.toleranceZero':
    '0: any violation in this group moves the whole group to the library.',
  'rsip.rsipGroupDialog.nameRequired': 'Give the group a name.',
  'rsip.rsipGroupDialog.createFailed': 'Could not create the group. Try again.',
  'rsip.rsipGroupDialog.create': 'Create group',
  'rsip.rsipViolationDialog.closeDialog': 'Close dialog',
  'rsip.rsipViolationDialog.confirmViolation': 'Confirm violation',
  'rsip.rsipViolationDialog.recordedInStats':
    'The violation is recorded in your stats and cannot be withdrawn.',
  'rsip.rsipViolationDialog.impactedDescendants': 'Also removed:',
  'rsip.rsipViolationDialog.violationReasonOptional':
    'Violation reason (optional)',
  'rsip.rsipViolationDialog.repairHintOptional': 'Repair hint (optional)',
  'rsip.rsipViolationDialog.confirmViolationVariant2': 'Confirm violation',
  'rsip.useRsipreparent.aPreviousReparentSaveIsStillInProgressTry':
    'The previous move is still saving. Try again in a moment.',
  'rsip.useRsipreparent.theNodeToMoveNoLongerExistsRefreshAnd':
    'That policy no longer exists. Refresh and try again.',
  'rsip.useRsipreparent.theSelectedParentNoLongerExistsChooseAnotherParent':
    'That policy no longer exists. Choose another one.',
  'rsip.useRsipreparent.cannotSelectTheNodeItselfAsParent':
    "A policy can't go under itself.",
  'rsip.useRsipreparent.cannotMoveANodeUnderItsDescendant':
    "It can't go under a policy that sits below it.",
  'rsip.useRsipreparent.couldNotSaveTheNewParentTryAgain':
    'Could not save the move. Try again.',
  'rsip.useRsiptimers.timerComplete': 'Timer complete',
  'rsip.useRsiptimers.rsipTimerHasEnded': 'Your policy timer has ended',
  'rsip.useRsiptimers.minutesMin': '{minutes} min',
  'rsip.useRsipviewCreationActions.strictModeAllowsOneNewPolicyPerDayKeep':
    'Strict mode allows one new policy per day. Keep one valid item or switch to free mode.',
  'rsip.useRsipviewCreationActions.addedOne':
    'Added “{title}”. It is highlighted in the tree below.',
  'rsip.useRsipviewCreationActions.addedMany':
    'Added {count} policies. The first is highlighted in the tree below.',
  'rsip.taskLink.rsipTaskLinkForm.selectRsipNode': 'Choose a policy',
  'rsip.taskLink.rsipTaskLinkForm.selectTaskGroup': 'Choose a task',
  'rsip.taskLink.rsipTaskLinkForm.group': 'Group',
  'rsip.taskLink.rsipTaskLinkForm.task': 'Task',
  'rsip.taskLink.rsipTaskLinkForm.addLink': 'Add link',
  'rsip.taskLink.rsipTaskLinkForm.automation': 'Ask first or not',
  'rsip.taskLink.rsipTaskLinkForm.effect': 'What happens',
  'rsip.taskLink.rsipTaskLinkForm.event': 'When',
  'rsip.taskLink.rsipTaskLinkList.noIntegrationLinksYet': 'No links yet.',
  'rsip.taskLink.rsipTaskLinkList.toggle': 'Link active: {sentence}',
  'rsip.taskLink.rsipTaskLinkList.missingPolicy': 'a removed policy',
  'rsip.taskLink.rsipTaskLinkList.missingTask': 'a deleted task',
  'rsip.taskLink.taskLinkUi.taskCompleted': 'Task completed',
  'rsip.taskLink.words.completed': 'is completed',
  'rsip.taskLink.words.interrupted': 'is interrupted',
  'rsip.taskLink.words.cycleCompleted': 'finishes a full cycle (task groups)',
  'rsip.taskLink.words.policyKept': 'is marked kept',
  'rsip.taskLink.words.kept': 'kept',
  'rsip.taskLink.words.broken': 'broken (a violation)',
  'rsip.taskLink.words.start': 'start',
  'rsip.taskLink.words.schedule': 'schedule',
  'rsip.taskLink.words.automatically': 'automatically',
  'rsip.taskLink.words.afterAsking': 'after asking me,',
  'rsip.taskLink.form.whenTask': 'When task',
  'rsip.taskLink.form.then': ',',
  'rsip.taskLink.form.markPolicy': 'mark policy',
  'rsip.taskLink.form.as': 'as',
  'rsip.taskLink.form.whenPolicy': 'When policy',
  'rsip.taskLink.form.isKeptThen': 'is marked kept,',
  'rsip.taskLink.form.task': 'task',
  'rsip.taskLink.sentence.taskToPolicy':
    'When task “{task}” {event}, {automation} mark “{policy}” as {effect}.',
  'rsip.taskLink.sentence.policyToTask':
    'When “{policy}” is marked kept, {automation} {effect} task “{task}”.',
  'ruleManager.ruleManagerViewView.loadingRules': 'Loading rules...',
  'ruleManager.ruleManagerViewView.confirmDeletion': 'Confirm deletion',
  'ruleManager.ruleManagerViewView.deleteRuleDeleteConfirmationRuleName':
    'Delete rule "{deleteConfirmationRuleName}"?',
  'ruleManager.ruleManagerViewView.exceptionRules': 'Exception Rules',
  'ruleManager.ruleManagerViewView.manageExceptionRulesForPausingOrEarlyCompletion':
    'Manage exception rules for pausing or early completion',
  'ruleManager.ruleManagerViewView.export': 'Export',
  'ruleManager.ruleManagerViewView.searchRuleNameOrDescription':
    'Search rule name or description...',
  'ruleManager.ruleManagerViewView.allTypes': 'All types',
  'ruleManager.ruleManagerViewView.mostUsed': 'Most used',
  'ruleManager.ruleManagerViewView.name': 'Name',
  'ruleManager.ruleManagerViewView.lastUsed': 'Last used',
  'ruleManager.ruleManagerViewView.noMatchingRules': 'No matching rules',
  'ruleManager.ruleManagerViewView.noRulesYet': 'No rules yet',
  'ruleManager.ruleManagerViewView.tryAdjustingYourSearchOrFilters':
    'Try adjusting your search or filters',
  'ruleManager.ruleManagerViewView.createYourFirstExceptionRuleToGetStarted':
    'Create your first exception rule to get started',
  'ruleManager.ruleManagerViewView.createRule': 'Create rule',
  'ruleManager.ruleManagerFormModal.editRule': 'Edit rule',
  'ruleManager.ruleManagerFormModal.createRule': 'Create rule',
  'ruleManager.ruleManagerFormModal.suggestedRuleNames':
    'Suggested rule names:',
  'ruleManager.ruleManagerFormModal.ruleName': 'Rule name *',
  'ruleManager.ruleManagerFormModal.eGBathroomBreakWaterPhoneCall':
    'e.g. bathroom break, water, phone call',
  'ruleManager.ruleManagerFormModal.ruleType': 'Rule type *',
  'ruleManager.ruleManagerFormModal.pauseOnlyCanOnlyPauseTheTimer':
    'Pause only — can only pause the timer',
  'ruleManager.ruleManagerFormModal.earlyCompletionOnlyCanOnlyCompleteTasksEarly':
    'Early completion only — can only complete tasks early',
  'ruleManager.ruleManagerFormModal.descriptionOptional':
    'Description (optional)',
  'ruleManager.ruleManagerFormModal.describeThisException':
    'Describe this exception...',
  'ruleManager.ruleManagerFormModal.update': 'Update',
  'ruleManager.ruleManagerFormModal.create': 'Create',
  'ruleManager.useRuleManagerActions.failedToCreateRulePleaseTryAgain':
    'Failed to create rule. Please try again.',
  'ruleManager.useRuleManagerActions.failedToUpdateRulePleaseTryAgain':
    'Failed to update rule. Please try again.',
  'ruleManager.useRuleManagerActions.failedToDeleteRule':
    'Failed to delete rule',
  'ruleManager.useRuleManagerActions.failedToExportRules':
    'Failed to export rules',
  'ruleManager.useRuleManagerData.failedToLoadRules': 'Failed to load rules',
  'ruleSelectionDialog.dialogFooter.cancel': 'Cancel',
  'ruleSelectionDialog.dialogHeader.chooseExceptionRule':
    'Choose exception rule',
  'ruleSelectionDialog.errorBanner.dismissError': 'Dismiss error',
  'ruleSelectionDialog.pauseDurationCard.pauseDuration': 'Pause duration',
  'ruleSelectionDialog.pauseDurationCard.pauseDurationInMinutes':
    'Pause duration in minutes',
  'ruleSelectionDialog.pauseDurationCard.minutes': 'Minutes',
  'ruleSelectionDialog.pauseDurationCard.indefinite': 'Indefinite',
  'ruleSelectionDialog.searchBar.searchRules': 'Search rules',
  'ruleSelectionDialog.searchBar.searchRulesOrTypeANewRuleName':
    'Search rules or type a new rule name...',
  'ruleSelectionDialog.pauseTimer': 'Pause timer',
  'ruleSelectionDialog.earlyCompletion': 'Early completion',
  'taskCompletionDialog.notesSection.notesOptional': 'Notes (optional)',
  'taskCompletionDialog.notesSection.addMoreDetailsOrThoughts':
    'Add more details or thoughts…',
  'taskCompletionDialog.notesSection.ctrlEnterToCompleteEscToCancel':
    'Ctrl+Enter to complete, Esc to cancel',
  'taskCompletionDialog.notesSection.addNotes': 'Add notes',
  'taskCompletionDialog.notesSection.addNotesVariant2': '+ Add notes',
  'taskCompletionDialog.taskCompletionDialogFooter.completeTask':
    'Complete task',
  'taskCompletionDialog.taskDescriptionSection.optional': ' (optional)',
  'taskCompletionDialog.taskDescriptionSection.showHistory': 'Show history',
  'taskCompletionDialog.taskDescriptionSection.history': 'History',
  'taskCompletionDialog.taskDescriptionSection.eGFinishCs61aPart1TabToAddNotes':
    'e.g. Finish CS61A Part 1 (Tab to add notes or auto-fill)',
  'taskCompletionDialog.taskDescriptionSection.eGFinishCs61aPart1OptionalTabToAdd':
    'e.g. Finish CS61A Part 1 (optional, Tab to add notes)',
  'taskCompletionDialog.taskDescriptionSection.recentDescriptions':
    'Recent descriptions',
  'taskCompletionDialog.taskDescriptionSection.tabToAddNotesOrAutoFillShiftTabForHistory':
    'Tab to add notes or auto-fill, Shift+Tab for history, Enter to complete',
  'taskCompletionDialog.taskDescriptionSection.descriptionOptionalTabToAddNotesEnterToComplete':
    'Description optional; Tab to add notes; Enter to complete',
  'taskGroupEditor.actionButtons.createGroup': 'Create group',
  'taskGroupEditor.basicInfoSection.setTheBasicInformationForThisGroup':
    'Set the basic information for this group',
  'taskGroupEditor.basicInfoSection.groupName': 'Group name',
  'taskGroupEditor.basicInfoSection.giveYourGroupAClearAndRecognizableName':
    'Give your group a clear and recognizable name',
  'taskGroupEditor.basicInfoSection.eGFinalsStudyPlanWebsiteProjectWorkoutPlan':
    'e.g. Finals study plan, Website project, Workout plan',
  'taskGroupEditor.basicInfoSection.groupDescription': 'Group description',
  'taskGroupEditor.basicInfoSection.describeTheGoalAndScopeOfThisGroup':
    'Describe the goal and scope of this group',
  'taskGroupEditor.basicInfoSection.describeTheGoalAndScopeEGFinalsStudyPlan':
    'Describe the goal and scope, e.g. Finals study plan with review, practice problems, and mock exams.',
  'taskGroupEditor.bookingSettingsSection.bookingSettings': 'Booking settings',
  'taskGroupEditor.bookingSettingsSection.configureBookingSignalDurationAndCompletionCondition':
    'Configure booking signal, duration, and completion condition',
  'taskGroupEditor.bookingSettingsSection.completionCondition':
    'Completion condition',
  'taskGroupEditor.bookingSettingsSection.eGOpenTheFirstSubtaskPrepareYourMaterials':
    'e.g. Open the first subtask, prepare your materials',
  'taskGroupEditor.bookingSettingsSection.thisIsTheActionYouMustCompleteDuringBookingSignaling':
    'This is the action you must complete during booking—signaling the start of the group execution.',
  'taskGroupEditor.durationSection.howLongTheBookingPhaseLastsForPreparationAnd':
    'How long the booking phase lasts for preparation and alignment',
  'taskGroupEditor.taskGroupEditorView.editGroup': 'Edit group',
  'taskGroupEditor.taskGroupEditorView.createGroup': 'Create group',
  'taskGroupEditor.taskGroupEditorView.editGroupVariant2': 'EDIT GROUP',
  'taskGroupEditor.taskGroupEditorView.createGroupVariant2': 'CREATE GROUP',
  'taskGroupEditor.taskGroupEditorView.groupSideRsipLinks':
    'Group-side RSIP links',
  'taskGroupEditor.taskGroupEditorView.configureLinksForThisTaskGroupDirectlyInThe':
    'Configure links for this task group directly in the editor. Conflicts use last-write-wins.',
  'taskGroupEditor.taskGroupEditorView.saveThisTaskGroupFirstThenConfigureRsipLinks':
    'Save this task group first, then configure RSIP links here.',
  'useChainDetail.interruptedByUser': 'Interrupted by user',
  'useTaskGroupEditor.pleaseEnterAGroupName': 'Please enter a group name',
  'useTaskGroupEditor.pleaseEnterAGroupDescription':
    'Please enter a group description',
  'useTaskGroupEditor.pleaseChooseABookingSignal':
    'Please choose a booking signal',
  'useTaskGroupEditor.pleaseEnterACustomBookingSignal':
    'Please enter a custom booking signal',
  'useTaskGroupEditor.pleaseEnterABookingCompletionCondition':
    'Please enter a booking completion condition',
  'virtualizedRuleList.createNewRuleItem.createNewRuleSearchQuery':
    'Create new rule: "{searchQuery}"',
  'virtualizedRuleList.createNewRuleItem.createAChainSpecificRule':
    'Create a chain-specific rule',
  'virtualizedRuleList.emptyState.noMatchingRulesFound':
    'No matching rules found',
  'virtualizedRuleList.emptyState.noRulesAvailable': 'No rules available',
  'virtualizedRuleList.emptyState.createSearchQuery': 'Create "{searchQuery}"',
  'virtualizedRuleList.formatting.justNow': 'Just now',
  'virtualizedRuleList.formatting.prefixMatch': 'Prefix match',
  'virtualizedRuleList.formatting.containsMatch': 'Contains match',
  'virtualizedRuleList.formatting.fuzzyMatch': 'Fuzzy match',
  'sessions.completion.saveIsNotConfirmedYourTaskIsRetainedRetry':
    'Save is not confirmed. Your task is retained; retry completion.',
  'sessions.completion.groupCompletedACycle': 'Group completed a cycle',
  'sessions.groupStartFlow.groupHasExpired': 'Group has expired',
  'sessions.groupStartFlow.cycleUpdatedGroupTotalCompletionsCompletedStartingCycleUpdatedGroupTotalCompletionsNext':
    'Cycle {updatedGroupTotalCompletions} completed. Starting cycle {updatedGroupTotalCompletionsNext}.',
  'sessions.scheduling.failedToSchedulePleaseTryAgain':
    'Failed to schedule. Please try again.',
  'sessions.scheduling.scheduleCompleted': 'Schedule completed',
  'sessions.scheduling.failedToCompleteBookingPleaseTryAgain':
    'Failed to complete booking. Please try again.',
  'sessions.start.failedToPersistSessionDatabaseMayBeReadOnlyOr':
    'Failed to persist session: database may be read-only or write is denied (check console).',
  'sessions.start.failedToCreateBettingSessionDatabaseMayBeReadOnly':
    'Failed to create betting session: database may be read-only (check console).',
  'useChainsDomain.saveFailedSafeDetail': 'Save failed: {safeDetail}',
  'useChainsDomain.saveFailedCheckTheConsoleForDetailsThenTry':
    'Save failed. Check the console for details, then try again.',
  'useCheckinDomain.dailyCheckInRequiresLogin': 'Daily check-in requires login',
  'useCheckinDomain.failedToLoadCheckInDataCheckTheConsoleFor':
    'Failed to load check-in data. Check the console for details, then try again.',
  'useCheckinDomain.checkInFailedCheckTheConsoleForDetailsThenTry':
    'Check-in failed. Check the console for details, then try again.',
  'useCheckinDomain.checkedInEarnedResultPointsEarnedPointsStreakResultConsecutiveDaysDays':
    'Checked in! Earned {resultPointsEarned} points. Streak: {resultConsecutiveDays} days.',
  'useCheckinDomain.checkInFailed': 'Check-in failed',
  'useGroupDomain.toastPrefixSafeDetailCheckTheConsoleForDetails':
    '{toastPrefix}: {safeDetail}\n\nCheck the console for details, then try again.',
  'useGroupDomain.copy': '(Copy)',
  'useGroupDomain.failedToUpdateRepeatCount': 'Failed to update repeat count',
  'useGroupDomain.failedToUpdateRepeatCountCheckTheConsoleFor':
    'Failed to update repeat count. Check the console for details, then try again.',
  'useImportExportDomain.authenticationFailedDuringImportPleaseMakeSureYouAre':
    'Authentication failed during import. Please make sure you are signed in and try again.',
  'useImportExportDomain.noValidChainsFoundToImport':
    'No valid chains found to import',
  'useRecycleBinDomain.deleteFailedSafeDetail': 'Delete failed: {safeDetail}',
  'useRecycleBinDomain.deleteFailedCheckTheConsoleForDetailsThenTry':
    'Delete failed. Check the console for details, then try again.',
  'useRecycleBinDomain.couldNotRestoreStateAfterTheErrorRefreshThePage':
    "Couldn't restore state after the error. Refresh the page to recover.",
  'duplication.enhancedHandler.creationHandlers.ruleTypeRuleTypeDoesNotMatchRequested':
    'Rule type ({ruleType}) does not match requested type ({requestedType})',
  'duplication.enhancedHandler.creationHandlers.similarRulesFoundSimilarNames':
    'Similar rules found: "{similarNames}"',
  'duplication.enhancedHandler.suggestionHelpers.ruleNameExistingRules0nameAlreadyExists':
    'Rule name "{existingRules0Name}" already exists',
  'feedback.errorMessageFormatter.invalidRuleTypePleaseCheckTheRuleSettings':
    'Invalid rule type. Please check the rule settings.',
  'feedback.errorMessageFormatter.validationFailedSafeDetail':
    'Validation failed: {safeDetail}',
  'feedback.errorMessageFormatter.validationFailed': 'Validation failed',
  'feedback.errorMessageFormatter.failedToSaveDataPleaseCheckYourConnectionOr':
    'Failed to save data. Please check your connection or try again.',
  'feedback.errorMessageFormatter.ruleNotFound': 'Rule not found',
  'feedback.errorMessageFormatter.duplicateRuleName': 'Duplicate rule name',
  'feedback.errorMessageFormatter.ruleTypeMismatch': 'Rule type mismatch',
  'feedback.errorMessageFormatter.invalidRuleType': 'Invalid rule type',
  'feedback.errorMessageFormatter.saveFailed': 'Save failed',
  'feedback.errorMessageFormatter.theSelectedRuleNoLongerExistsItMayHave':
    'The selected rule no longer exists. It may have been deleted. Please choose another rule or create a new one.',
  'feedback.errorMessageFormatter.theRuleDoesNotExistOrHasBeenDeleted':
    'The rule does not exist or has been deleted. Please choose another rule or create a new one.',
  'feedback.errorMessageFormatter.thisRuleNameAlreadyExistsPleaseChooseADifferent':
    'This rule name already exists. Please choose a different name or use the existing rule.',
  'feedback.errorMessageFormatter.thisRuleTypeDoesNotMatchTheCurrentAction':
    'This rule type does not match the current action. Please choose a compatible rule type.',
  'importExport.import.chains.invalidImportFormatNoValidChainsFound':
    'Invalid import format: no valid chains found',
  'importExport.import.chains.importDataContainsDuplicateChainIdSourceId':
    'Import data contains duplicate chain ID: {sourceId}',
  'importExport.import.chains.untitledChain': 'Untitled chain',
  'importExport.import.payload.invalidImportFormatFileContentIsNotAnObject':
    'Invalid import format: file content is not an object.',
  'importExport.import.rsipCore.untitledPolicy': 'Untitled policy',
  'platform.systemNotificationService.taskFailed': 'Task failed',
  'platform.systemNotificationService.taskEndingSoon': 'Task ending soon',
  'platform.systemNotificationService.scheduleExpiring': 'Schedule expiring',
  'platform.systemNotificationService.scheduleFailed': 'Schedule failed',
  'ruleManager.ruleMaintenanceService.similarRulesFoundSimilarRuleNames':
    'Similar rules found: {similarRuleNames}',
  'storage.storageContext.supabaseIsNotConfiguredSoCloudModeIsUnavailable':
    'Supabase is not configured, so cloud mode is unavailable.',
  'storage.storageContext.failedToLoadCloudStorageSwitchedBackToLocal':
    'Failed to load cloud storage. Switched back to local mode.',
  'storage.storageContext.initializingStorage': 'Initializing storage…',
  'platformAdapters.updater.newVersionFoundUpdatingAndRestarting':
    'New version found. Updating and restarting…',
  'importUnitsModal.controllerSelectedUnitsSizeSelectedModeLabel':
    '{controllerSelectedUnitsSize} selected ({modeLabel})',
  'ruleItem.diffDaysDAgo': '{diffDays}d ago',
  'ruleItem.weeksWAgo': '{weeks}w ago',
  'ruleItem.monthsMoAgo': '{months}mo ago',
  'auxiliaryJudgment.auxiliaryJudgmentActions.bookingStreakResetsFromPropsChainAuxiliaryStreakTo0':
    'Booking streak resets from #{propsChainAuxiliaryStreak} to #0',
  'bettingModal.bettingFormSections.betAmountPts': '≈ {betAmount} pts',
  'bettingModal.useBetPlacementForm.betPlacedBetNumAmountPointsPotentialPayoutResultValuePotentialPayoutPoints':
    'Bet placed! Bet {numAmount} points, potential payout {resultValuePotentialPayout} points',
  'groupCard.groupCardSummary.groupTotalCompletionsCycles':
    '#{groupTotalCompletions} cycles',
  'groupCard.groupCardSummary.cycleGroupTotalCompletions1InProgress':
    '• Cycle {groupTotalCompletions1} in progress',
  'groupView.groupOverview.completedGroupTotalCompletionsCycles':
    'Completed {groupTotalCompletions} cycles',
  'groupView.groupOverview.progressCompletedProgressTotalRepeats':
    '({progressCompleted}/{progressTotal} repeats)',
  'groupView.groupViewHeader.cyclePropsGroupTotalCompletions1InProgress':
    '🔄 Cycle {propsGroupTotalCompletions1} in progress',
  'recycleBinModal.bulkActionsBar.selectedChainsCountSelected':
    '{selectedChainsCount} selected',
  'recycleBinModal.timeFormat.diffMinutesMinAgo': '{diffMinutes} min ago',
  'ruleSelectionDialog.chainInfoCard.elapsedMathFloorSessionContextElapsedTime60Min':
    'Elapsed {mathFloorSessionContextElapsedTime60} min',
  'ruleSelectionDialog.chainInfoCard.mathFloorSessionContextRemainingTime60MinRemaining':
    ', {mathFloorSessionContextRemainingTime60} min remaining',
  'ruleSelectionDialog.dialogHeader.chooseARuleForActionLabel':
    'Choose a rule for {actionLabel}',
  'virtualizedRuleList.formatting.diffHoursHAgo': '{diffHours}h ago',
  'platform.systemNotificationService.quotedChainNameReason':
    '{quotedChainName}: {reason}',
  'platform.systemNotificationService.chainNameCompletedSuffixCurrentStreakStreak':
    '"{chainName}" completed!{suffix} Current streak: #{streak}',
  'platform.systemNotificationService.chainNameHasTimeRemainingLeftStayFocused':
    '"{chainName}" has {timeRemaining} left. Stay focused!',
  'platform.systemNotificationService.chainNameScheduleHasTimeRemainingLeftGetReady':
    '"{chainName}" schedule has {timeRemaining} left. Get ready to start!',
  'platform.systemNotificationService.chainNameScheduleExpiredAdjudicationRequired':
    '"{chainName}" schedule expired. Adjudication required.',
  'useSafeSaveChains.saveFailedReloaded':
    "Couldn't save the change. Your chains were reloaded from storage.",
} as const;
