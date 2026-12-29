/** 0–1 progress for tree growth (height/leafiness) */
interface TreeIllustrationProps {
  progress: number
  className?: string
}

export function TreeIllustration({ progress, className = '' }: TreeIllustrationProps) {
  const height = 40 + progress * 80
  const opacity = 0.4 + progress * 0.6
  return (
    <div className={`flex flex-col items-center justify-end ${className}`}>
      <svg
        viewBox="0 0 80 120"
        className="max-h-32 w-auto"
        opacity={opacity}
        aria-hidden
      >
        {/* Trunk */}
        <rect
          x="34"
          y={100 - height * 0.3}
          width="12"
          height={height * 0.3}
          fill="#91633d"
        />
        {/* Foliage - scales with progress */}
        <ellipse
          cx="40"
          cy={60}
          rx={20 * (0.5 + progress * 0.5)}
          ry={35 * (0.5 + progress * 0.5)}
          fill="#059669"
        />
        <ellipse
          cx="40"
          cy="45"
          rx={18 * (0.5 + progress * 0.5)}
          ry={25 * (0.5 + progress * 0.5)}
          fill="#34d399"
        />
      </svg>
    </div>
  )
}
