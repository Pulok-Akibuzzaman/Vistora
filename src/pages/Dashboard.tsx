import { NavLink } from 'react-router'
import Icon, { type IconName } from '../components/Icon'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../lib/authContext'
import {
  fetchDashboardStats,
  fetchResults,
  fetchTasks,
  createTask,
  toggleTaskComplete,
  deleteTaskApi,
  type DashboardStats,
  type StoredExamResult,
  type StudyTask,
} from '../lib/api'

type ModuleFilter = 'all' | 'Writing' | 'Reading' | 'Listening' | 'Speaking'

const DEFAULT_SKILLS = [
  { skill: 'Writing', score: null, hasAttempts: false, attemptsCount: 0, target: 8.0, color: '#DC2626', bg: '#FEE2E2' },
  { skill: 'Reading', score: null, hasAttempts: false, attemptsCount: 0, target: 8.0, color: '#DC2626', bg: '#FEE2E2' },
  { skill: 'Listening', score: null, hasAttempts: false, attemptsCount: 0, target: 8.0, color: '#DC2626', bg: '#FEE2E2' },
  { skill: 'Speaking', score: null, hasAttempts: false, attemptsCount: 0, target: 8.0, color: '#DC2626', bg: '#FEE2E2' },
]

const SKILL_META: Record<string, { icon: IconName; path: string; cta: string; duration: string }> = {
  Writing: { icon: 'pen', path: '/writing', cta: 'Start Writing Evaluation', duration: '20 min' },
  Reading: { icon: 'book-open', path: '/practice', cta: 'Start Reading Practice', duration: '20 min' },
  Listening: { icon: 'headphones', path: '/practice', cta: 'Start Listening Diagnostic', duration: '15 min' },
  Speaking: { icon: 'mic', path: '/practice', cta: 'Start Speaking Interview', duration: '12 min' },
}

const DEFAULT_WEEKLY = [
  { day: 'Mon', mins: 65 },
  { day: 'Tue', mins: 90 },
  { day: 'Wed', mins: 45 },
  { day: 'Thu', mins: 120 },
  { day: 'Fri', mins: 80 },
  { day: 'Sat', mins: 30 },
  { day: 'Sun', mins: 15 },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [tasks, setTasks] = useState<StudyTask[]>([])
  const [newTask, setNewTask] = useState('')
  const [examResults, setExamResults] = useState<StoredExamResult[]>([])
  const [selectedResultId, setSelectedResultId] = useState<string>('')
  const [selectedModule, setSelectedModule] = useState<ModuleFilter>('all')
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null)

  useEffect(() => {
    const loadData = () => {
      fetchDashboardStats(user?.email, user?.targetBand).then(setStats).catch(() => { })
      fetchTasks(user?.id).then(setTasks).catch(() => { })
      fetchResults(user?.email, user?.id)
        .then(results => {
          setExamResults(results)
          setSelectedResultId(prev => (prev && results.some(r => r.id === prev) ? prev : results[0]?.id ?? ''))
        })
        .catch(() => { })
    }

    loadData()
    window.addEventListener('vistora:result-saved', loadData)
    window.addEventListener('storage', loadData)
    return () => {
      window.removeEventListener('vistora:result-saved', loadData)
      window.removeEventListener('storage', loadData)
    }
  }, [user?.email, user?.id, user?.targetBand])

  const addTask = async (event: FormEvent) => {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return
    try {
      const task = await createTask(title, 'Today', user?.id)
      setTasks(current => [task, ...current])
    } catch {
      const localTask: StudyTask = { id: Date.now(), title, due: 'Today', complete: false }
      setTasks(current => [localTask, ...current])
    }
    setNewTask('')
  }

  const toggleTask = async (id: number, currentComplete: boolean) => {
    setTasks(current => current.map(t => (t.id === id ? { ...t, complete: !currentComplete } : t)))
    try {
      await toggleTaskComplete(id, !currentComplete, user?.id)
    } catch { }
  }

  const deleteTask = async (id: number) => {
    setTasks(current => current.filter(t => t.id !== id))
    try {
      await deleteTaskApi(id, user?.id)
    } catch { }
  }

  const completedTasks = tasks.filter(task => task.complete).length

  const scoredAttempts = examResults.filter(r => typeof r.overallBand === 'number' && r.overallBand > 0)
  const overallBand: number | null =
    stats?.overallBand && stats.overallBand > 0
      ? stats.overallBand
      : scoredAttempts.length > 0
        ? scoredAttempts.reduce((sum, r) => sum + (r.overallBand || 0), 0) / scoredAttempts.length
        : null
  const targetBand = stats?.targetBand ?? (user?.targetBand || 8.0)
  const streakDays = stats?.streakDays ?? 6

  // Order skills consistently: Writing, Reading, Listening, Speaking
  const skillScores = useMemo(() => {
    const raw = stats?.skillScores ?? DEFAULT_SKILLS.map(s => ({ ...s, target: targetBand }))
    const order = ['Writing', 'Reading', 'Listening', 'Speaking']
    return [...raw].sort((a, b) => {
      const ia = order.indexOf(a.skill)
      const ib = order.indexOf(b.skill)
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
    })
  }, [stats?.skillScores, targetBand])

  // Determine the next recommended diagnostic/practice action
  const nextUpSkill = useMemo(() => {
    const listening = skillScores.find(s => s.skill === 'Listening' && !(s.hasAttempts && s.score && s.score > 0))
    if (listening) return 'Listening'
    const unassessed = skillScores.find(s => !(s.hasAttempts && s.score && s.score > 0))
    return unassessed?.skill ?? 'Listening'
  }, [skillScores])
  const nextAction = SKILL_META[nextUpSkill] ?? SKILL_META.Listening

  const weeklyProgress = stats?.weeklyProgress?.length ? stats.weeklyProgress : DEFAULT_WEEKLY
  const maxMins = Math.max(...weeklyProgress.map(d => d.mins), 1)
  const totalWeeklyMins = weeklyProgress.reduce((sum, d) => sum + d.mins, 0)

  // Default active day to the peak day (e.g. Thu: 120m) until user clicks another bar
  const peakDayIndex = useMemo(() => {
    let bestIdx = 0
    weeklyProgress.forEach((d, idx) => {
      if (d.mins > weeklyProgress[bestIdx].mins) bestIdx = idx
    })
    return bestIdx
  }, [weeklyProgress])
  const activeDayIndex = selectedDayIndex !== null && selectedDayIndex < weeklyProgress.length ? selectedDayIndex : peakDayIndex
  const activeDay = weeklyProgress[activeDayIndex] ?? weeklyProgress[0]

  const filteredResults = useMemo(() => {
    if (selectedModule === 'all') return examResults
    return examResults.filter(r => r.testType === selectedModule || r.testType === 'Full Test')
  }, [examResults, selectedModule])

  const selectedResult = useMemo(() => {
    if (filteredResults.length === 0) return undefined
    return filteredResults.find(r => r.id === selectedResultId) ?? filteredResults[0]
  }, [filteredResults, selectedResultId])

  const firstName = user?.name ? user.name.split(' ')[0] : 'Learner'

  // Compute inspector metrics for the selected exam result
  const inspectorMetrics = useMemo(() => {
    if (!selectedResult) return null
    const hasRaw = selectedResult.correctAnswers !== undefined && selectedResult.totalQuestions !== undefined
    if (hasRaw) {
      const total = selectedResult.totalQuestions || 1
      const pct = Math.min(100, Math.round(((selectedResult.correctAnswers ?? 0) / total) * 100))
      return {
        leftText: `Raw Score: ${selectedResult.correctAnswers} / ${selectedResult.totalQuestions}`,
        rightText: `${pct}% Accuracy`,
        pct,
      }
    }
    if (selectedResult.overallBand !== null && selectedResult.overallBand > 0) {
      const pct = Math.min(100, Math.round((selectedResult.overallBand / targetBand) * 100))
      const skillEntries = selectedResult.skillBands
        ? Object.entries(selectedResult.skillBands)
          .filter(([, v]) => typeof v === 'number')
          .map(([k, v]) => `${k.slice(0, 2).toUpperCase()} ${Number(v).toFixed(1)}`)
          .join(' · ')
        : ''
      return {
        leftText: skillEntries || `Target Band: ${targetBand.toFixed(1)}`,
        rightText: `${pct}% Target Readiness`,
        pct,
      }
    }
    return {
      leftText: 'Evaluation in progress',
      rightText: 'Awaiting Score',
      pct: 0,
    }
  }, [selectedResult, targetBand])

  return (
    <div className="min-h-full">
      {/* EDITORIAL KPI RIBBON */}
      <section className="border-b border-divider bg-surface">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <span className="label-tag">ACADEMIC PREPARATION</span>
              <h1 className="text-2xl font-bold text-ink plex tracking-tight mt-0.5">
                Welcome back, {firstName}
              </h1>
            </div>

            <div className="hidden sm:block h-10 w-px bg-divider" />

            {/* Band Score Typography Metric */}
            <div className="flex items-baseline gap-3">
              <div>
                <span className="block mono text-[11px] font-semibold tracking-widest uppercase text-subtle">
                  OVERALL BAND
                </span>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="mono text-3xl sm:text-4xl font-bold text-accent tabular-nums leading-none">
                    {overallBand !== null ? overallBand.toFixed(1) : '—'}
                  </span>
                  <span className="mono text-xs text-subtle tabular-nums">
                    / {targetBand.toFixed(1)} GOAL
                  </span>
                </div>
              </div>
              <span className="rounded-sm bg-emerald-50 border border-emerald-200 px-2 py-0.5 mono text-[11px] font-semibold text-emerald-800 tabular-nums">
                {streakDays}-DAY STREAK
              </span>
            </div>
          </div>

          {/* Single Focused Action */}
          <div className="flex items-center gap-3">
            <span className="hidden xl:inline text-xs text-subtle">
              Next up: {nextUpSkill} Diagnostic ({nextAction.duration})
            </span>
            <NavLink
              to={nextAction.path}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#DC2626] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              <Icon name={nextAction.icon} size={16} />
              <span>{nextAction.cta}</span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* 3-ZONE STUDIO WORKSPACE */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT STUDIO SIDEBAR (3 COLS): MODULE FOCUS + STUDY PLAN */}
          <aside className="lg:col-span-3 flex flex-col gap-5">
            {/* Module Focus Selector */}
            <nav
              aria-label="Skill modules"
              className="rounded-md border border-divider bg-surface p-4 shadow-sm flex flex-col gap-1"
            >
              <span className="px-2.5 py-1.5 mono text-[11px] font-semibold tracking-widest uppercase text-subtle">
                SKILL MODULES
              </span>

              <button
                type="button"
                onClick={() => setSelectedModule('all')}
                className={`flex items-center justify-between rounded px-2.5 py-2 text-xs font-semibold transition-colors ${selectedModule === 'all'
                  ? 'bg-electric-soft text-accent'
                  : 'text-ink hover:bg-surface-2'
                  }`}
              >
                <span className="flex items-center gap-2">
                  <Icon name="clipboard" size={16} />
                  <span>All Modules</span>
                </span>
                <span className="mono text-[11px] tabular-nums">
                  {overallBand !== null ? overallBand.toFixed(1) : '—'}
                </span>
              </button>

              {skillScores.map(s => {
                const isSelected = selectedModule === s.skill
                const hasScore = s.hasAttempts && typeof s.score === 'number' && s.score > 0
                const meta = SKILL_META[s.skill] ?? { icon: 'book-open' as IconName }
                return (
                  <button
                    key={s.skill}
                    type="button"
                    onClick={() => setSelectedModule(s.skill as ModuleFilter)}
                    className={`flex items-center justify-between rounded px-2.5 py-2 text-xs font-semibold transition-colors ${isSelected
                      ? 'bg-electric-soft text-accent'
                      : 'text-ink hover:bg-surface-2'
                      }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        name={meta.icon}
                        size={16}
                        className={hasScore || isSelected ? 'text-accent' : 'text-subtle'}
                      />
                      <span>{s.skill}</span>
                    </span>
                    {hasScore ? (
                      <span className="mono text-[11px] tabular-nums">
                        {(s.score as number).toFixed(1)}
                      </span>
                    ) : (
                      <span className="rounded-sm bg-amber-50 border border-amber-200 px-1.5 py-0.5 mono text-[10px] font-semibold text-amber-800">
                        NEW
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* Compact Study Plan Checklist */}
            <section className="rounded-md border border-divider bg-surface p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-ink plex">Study Plan</h2>
                <span className="mono text-[11px] text-subtle tabular-nums">
                  {completedTasks}/{tasks.length}
                </span>
              </div>

              <form onSubmit={addTask} className="flex gap-1.5">
                <input
                  type="text"
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  placeholder="New task..."
                  aria-label="New study task"
                  className="min-w-0 flex-1 rounded border border-divider bg-surface-2 px-2.5 py-1.5 text-xs text-ink placeholder:text-faint focus:border-[#DC2626] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!newTask.trim()}
                  aria-label="Add study task"
                  className="rounded bg-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-mid disabled:opacity-40"
                >
                  +
                </button>
              </form>

              {tasks.length > 0 ? (
                <ul className="divide-y divide-divider-soft">
                  {tasks.map(task => (
                    <li key={task.id} className="flex items-center gap-2 py-2">
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id, task.complete)}
                        aria-label={task.complete ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border text-[10px] transition-colors ${task.complete
                          ? 'border-[#DC2626] bg-[#DC2626] text-white'
                          : 'border-line-strong bg-surface text-transparent hover:border-[#DC2626]'
                          }`}
                      >
                        ✓
                      </button>
                      <span
                        className={`flex-1 text-xs leading-snug ${task.complete ? 'text-subtle line-through' : 'text-ink'
                          }`}
                      >
                        {task.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Remove ${task.title}`}
                        className="mono text-xs text-faint hover:text-accent px-1 transition-colors"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-4 text-center">
                  <div className="mono text-[11px] font-semibold text-ink">ALL CLEAR</div>
                  <p className="mt-1 text-xs text-subtle">Add a study task to stay on track.</p>
                </div>
              )}
            </section>
          </aside>

          {/* CENTER-RIGHT STUDIO STAGE (9 COLS) */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            {/* TOP ROW: HORIZONTAL BAND GAP CHART + WEEKLY STUDY TIME */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Horizontal Band Gap Breakdown (7 cols) */}
              <section className="md:col-span-7 rounded-md border border-divider bg-surface p-6 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-ink plex">Band Gap Breakdown</h2>
                  <span className="mono text-[11px] font-semibold tracking-widest uppercase text-subtle">
                    TARGET: {targetBand.toFixed(1)}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {skillScores.map(s => {
                    const hasScore = s.hasAttempts && typeof s.score === 'number' && s.score > 0
                    const scoreVal = hasScore ? (s.score as number) : 0
                    const pct = Math.min(100, Math.round((scoreVal / 9) * 100))
                    const meta = SKILL_META[s.skill] ?? { path: '/practice' }
                    return (
                      <div key={s.skill} className="flex items-center gap-3">
                        <span
                          className={`w-20 text-xs font-semibold ${hasScore ? 'text-ink' : 'text-subtle'
                            }`}
                        >
                          {s.skill}
                        </span>
                        <div className="flex-1 h-2.5 rounded-full bg-surface-3 overflow-hidden">
                          {hasScore && (
                            <div
                              className="h-full rounded-full bg-[#DC2626] transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          )}
                        </div>
                        {hasScore ? (
                          <span className="w-12 text-right mono text-xs font-semibold text-ink tabular-nums">
                            {scoreVal.toFixed(1)}
                          </span>
                        ) : (
                          <NavLink
                            to={meta.path}
                            className="w-12 text-right mono text-[11px] font-semibold text-accent hover:underline"
                          >
                            START
                          </NavLink>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* Weekly Study Time (5 cols) */}
              <section className="md:col-span-5 rounded-md border border-divider bg-surface p-6 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="mono text-[11px] font-semibold tracking-widest uppercase text-subtle">
                      THIS WEEK
                    </span>
                    <div className="text-2xl font-bold text-ink plex tabular-nums mt-0.5">
                      {totalWeeklyMins} mins
                    </div>
                  </div>
                  <span className="rounded-sm bg-electric-soft px-2 py-0.5 mono text-[11px] font-semibold text-accent-strong tabular-nums">
                    {activeDay.day.toUpperCase()}: {activeDay.mins}M
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-1.5 items-end h-24 pt-2">
                  {weeklyProgress.map((d, idx) => {
                    const isSelected = idx === activeDayIndex
                    const isHigh = d.mins >= 90
                    const heightPct = d.mins > 0 ? Math.max(14, Math.round((d.mins / maxMins) * 100)) : 8
                    return (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => setSelectedDayIndex(idx)}
                        aria-label={`${d.day}: ${d.mins} minutes`}
                        className="group flex flex-col items-center justify-end gap-1 h-full rounded-sm focus:outline-none"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className={`w-full rounded-t transition-all duration-300 ${isHigh
                              ? 'bg-[#DC2626]'
                              : d.mins > 0
                                ? 'bg-electric-dim group-hover:bg-[#DC2626]'
                                : 'bg-surface-3 group-hover:bg-[#DC2626]'
                              } ${isSelected ? 'ring-2 ring-line-ink ring-offset-1 ring-offset-surface' : ''}`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span
                          className={`mono text-[11px] ${isSelected ? 'font-bold text-ink' : 'text-subtle'
                            }`}
                        >
                          {d.day[0]}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </section>
            </div>

            {/* BOTTOM: EXAM ARCHIVE & DIAGNOSTIC INSPECTOR */}
            <section className="rounded-md border border-divider bg-surface shadow-sm overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-divider bg-surface-2 px-6 py-3.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold text-ink plex">Exam Results &amp; Submissions</h2>
                  <span className="rounded-sm border border-divider bg-surface px-2 py-0.5 mono text-[11px] font-semibold text-subtle tabular-nums">
                    {filteredResults.length} RECORDED
                  </span>
                </div>
                <NavLink to="/results" className="text-xs font-semibold text-accent hover:underline">
                  Full diagnostic reports →
                </NavLink>
              </div>

              {filteredResults.length > 0 && selectedResult ? (
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Exam List */}
                  <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-divider divide-y divide-divider-soft max-h-[380px] overflow-y-auto">
                    {filteredResults.map(result => {
                      const isActive = result.id === selectedResult.id
                      const bandText =
                        result.overallBand !== null
                          ? `Band ${result.overallBand}`
                          : result.correctAnswers !== undefined && result.totalQuestions
                            ? `${result.correctAnswers}/${result.totalQuestions}`
                            : 'Pending'
                      const scoreColor =
                        result.overallBand === null
                          ? 'text-caution'
                          : result.overallBand >= 6.0
                            ? 'text-positive'
                            : 'text-accent'

                      return (
                        <button
                          key={result.id}
                          type="button"
                          onClick={() => setSelectedResultId(result.id)}
                          className={`w-full text-left p-4 flex items-start justify-between gap-2 transition-colors ${isActive
                            ? 'bg-surface-2 border-l-2 border-l-[#DC2626]'
                            : 'hover:bg-surface-2'
                            }`}
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-ink plex truncate">
                              {result.testTitle}
                            </div>
                            <div className="mono text-[11px] text-subtle mt-1">
                              {new Date(result.completedAt).toLocaleDateString()} · {result.testType}
                            </div>
                          </div>
                          <span className={`mono text-xs font-semibold shrink-0 tabular-nums ${scoreColor}`}>
                            {bandText}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Diagnostic Report Inspector */}
                  <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
                    <div className="flex items-start justify-between gap-4 border-b border-divider pb-4">
                      <div>
                        <span className="mono text-[11px] font-semibold tracking-widest uppercase text-subtle">
                          {selectedResult.source.toUpperCase()} EVALUATION
                        </span>
                        <h3 className="text-lg font-bold text-ink plex mt-1">
                          {selectedResult.testTitle}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="mono text-3xl sm:text-4xl font-bold text-accent tabular-nums leading-none">
                          {selectedResult.overallBand !== null
                            ? selectedResult.overallBand.toFixed(1)
                            : '—'}
                        </div>
                        <span className="mono text-[10px] font-semibold tracking-widest uppercase text-subtle">
                          OVERALL BAND
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-subtle leading-relaxed">
                      {selectedResult.comment}
                    </p>

                    {inspectorMetrics && (
                      <div className="rounded border border-divider bg-surface-2 p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-ink tabular-nums">
                            {inspectorMetrics.leftText}
                          </span>
                          <span className="mono text-xs font-semibold text-accent tabular-nums">
                            {inspectorMetrics.rightText}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-surface-3 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#DC2626] transition-all duration-300"
                            style={{ width: `${inspectorMetrics.pct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-xs text-subtle">
                    {selectedModule === 'all'
                      ? 'No test results saved yet. Start a practice test or AI writing evaluation!'
                      : `No ${selectedModule} results recorded yet.`}
                  </p>
                  <NavLink
                    to={selectedModule !== 'all' ? (SKILL_META[selectedModule]?.path ?? '/practice') : '/practice'}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    Start {selectedModule === 'all' ? 'a practice test' : `${selectedModule} practice`} →
                  </NavLink>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
