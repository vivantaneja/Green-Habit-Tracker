import { useState } from 'react'
import type { ComponentType } from 'react'
import type { Habit } from '../types'
import type { DistanceUnit } from '../lib/distanceUnit'
import { Bottle, ShoppingBag, Bike, Recycle, Lightbulb, Droplets, Bus, Utensils, Leaf } from './Icons'
import { useUnitPreferences } from '../hooks/useUnitPreferences'
import {
  convertHabitDisplayAmountToBase,
  getHabitDisplayMeasurement,
} from '../lib/measurementUnits'

const HABIT_ICONS: Record<string, ComponentType<{ className?: string; size?: number }>> = {
  'no-plastic-bottle': Bottle,
  'reusable-bag': ShoppingBag,
  'bike-walk': Bike,
  recycle: Recycle,
  'meat-free-day': Utensils,
  'lights-off': Lightbulb,
  'shorter-shower': Droplets,
  'public-transport': Bus,
  composted: Leaf,
  'paper-recycled': Recycle,
  'glass-recycled': Bottle,
}

interface HabitCardProps {
  habit: Habit
  /** Total for today (in storage unit: count or km) */
  count: number
  /** Called when user adjusts today's total; delta is in storage unit (count or km). */
  onAdjust: (delta: number) => void
  /** Display unit for distance habits (count is always stored in km) */
  distanceUnit?: DistanceUnit
}

export function HabitCard({
  habit,
  count = 0,
  onAdjust,
  distanceUnit,
}: HabitCardProps) {
  const [unitPrefs] = useUnitPreferences()
  const effectivePrefs = distanceUnit
    ? { ...unitPrefs, distance: distanceUnit }
    : unitPrefs
  const display = getHabitDisplayMeasurement(habit.id, count, effectivePrefs, habit.unit)
  const singleUnit = display.shortUnit.replace(/s$/, '')
  const [addInput, setAddInput] = useState('')
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)

  const getAmountValue = () => {
    const parsed = addInput.trim() === '' ? null : parseFloat(addInput)
    return parsed != null && !Number.isNaN(parsed) && parsed > 0 ? parsed : 1
  }

  const getAmountFromInput = () => {
    return convertHabitDisplayAmountToBase(
      habit.id,
      getAmountValue(),
      effectivePrefs,
      count
    )
  }

  const handleQuickAdd = () => {
    onAdjust(display.quickStepBase)
  }

  const handleQuickReduce = () => {
    onAdjust(-display.quickStepBase)
  }

  const handleCustomAdd = () => {
    onAdjust(getAmountFromInput())
    setAddInput('')
  }

  const handleCustomReduce = () => {
    onAdjust(-getAmountFromInput())
    setAddInput('')
  }

  return (
    <div className="rounded-lg bg-white p-4 sm:p-5 shadow-card">
      <div className="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
            {(() => {
              const Icon = HABIT_ICONS[habit.id] ?? Recycle
              return <Icon className="h-5 w-5" size={20} />
            })()}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900">{habit.name}</h3>
            <p className="mt-1 text-sm tabular-nums text-slate-600" aria-live="polite">
              Today <span className="text-base font-semibold text-slate-900">
                {display.valueLabel}
              </span>{' '}
              <span className="font-medium text-slate-600">{display.value === 1 ? display.unit.replace(display.shortUnit, singleUnit) : display.unit}</span>
            </p>
          </div>
        </div>
        <div className="stepper flex items-center justify-between overflow-hidden rounded-lg border border-slate-300 bg-white">
          <button
            type="button"
            onClick={handleQuickReduce}
            className="h-11 w-11 bg-slate-50 text-lg font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            aria-label={`Decrease ${habit.name} by one`}
            title="Decrease by one"
          >
            −
          </button>
          <div className="min-w-[5.5rem] px-3 text-center text-xs font-medium uppercase tracking-wide text-slate-600">
            1 {singleUnit}
          </div>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="h-11 w-11 bg-primary-700 text-lg font-semibold text-white transition-colors hover:bg-primary-800"
            aria-label={`Increase ${habit.name} by one`}
            title="Increase by one"
          >
            +
          </button>
        </div>

        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={() => setIsAdvancedOpen((open) => !open)}
            className="text-sm font-medium text-primary-700 hover:text-primary-800"
            aria-expanded={isAdvancedOpen}
          >
            {isAdvancedOpen ? 'Hide custom amount' : 'Custom amount'}
          </button>

          {isAdvancedOpen && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <input
                type="number"
                min={0}
                step={display.inputStep}
                className="h-11 w-24 rounded-lg border-2 border-slate-300 px-3 py-0 text-base tabular-nums focus:border-primary-500"
                value={addInput}
                placeholder="1"
                onChange={(e) => setAddInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleCustomAdd())}
                aria-label={`Custom amount in ${display.shortUnit}`}
              />
              <span className="text-sm text-slate-600">{display.shortUnit}</span>
              <button
                type="button"
                onClick={handleCustomReduce}
                className="h-11 min-w-20 rounded-lg bg-slate-100 px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
              >
                Apply -
              </button>
              <button
                type="button"
                onClick={handleCustomAdd}
                className="h-11 min-w-20 rounded-lg bg-primary-700 px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
              >
                Apply +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
