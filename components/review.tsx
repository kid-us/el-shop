"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface RatingRow {
  stars: number
  count: number
}

const RATING_DATA: RatingRow[] = [
  { stars: 5, count: 7 },
  { stars: 4, count: 4 },
  { stars: 3, count: 0 },
  { stars: 2, count: 3 },
  { stars: 1, count: 6 },
]

const TOTAL_REVIEWS = RATING_DATA.reduce((sum, r) => sum + r.count, 0)
const OVERALL_RATING = (
  RATING_DATA.reduce((sum, r) => sum + r.stars * r.count, 0) / TOTAL_REVIEWS
).toFixed(1)

interface StarIconProps {
  filled: boolean
  half?: boolean
  size?: number
  onClick?: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  interactive?: boolean
}

function StarIcon({
  filled,
  half = false,
  size = 20,
  onClick,
  onMouseEnter,
  onMouseLeave,
  interactive = false,
}: StarIconProps) {
  const gradientId = `half-grad-${size}`
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: interactive ? "pointer" : "default" }}
    >
      <defs>
        {half && (
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="50%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        )}
      </defs>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={filled ? "#1e3a8a" : half ? `url(#${gradientId})` : "transparent"}
        stroke="#1e3a8a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface RatingStarsProps {
  rating: number
  size?: number
}

function RatingStars({ rating, size = 20 }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => {
        const star = i + 1
        const filled = star <= Math.floor(rating)
        const half = !filled && star === Math.ceil(rating) && rating % 1 !== 0
        return <StarIcon key={star} filled={filled} half={half} size={size} />
      })}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ReviewsSection() {
  const [hovered, setHovered] = useState<number>(0)
  const [selected, setSelected] = useState<number>(0)
  const [activeFilter, setActiveFilter] = useState<number | null>(null)

  const handleFilterClick = (stars: number) => {
    setActiveFilter((prev) => (prev === stars ? null : stars))
  }

  return (
    <section className="mx-auto w-full py-20">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Reviews</h2>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium">Rating Snapshot</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Select a row below to filter reviews.
            </p>
          </div>

          <div className="space-y-2">
            {RATING_DATA.map(({ stars, count }) => {
              const pct = TOTAL_REVIEWS > 0 ? (count / TOTAL_REVIEWS) * 100 : 0
              const isActive = activeFilter === stars

              return (
                <button
                  key={stars}
                  type="button"
                  onClick={() => handleFilterClick(stars)}
                  className={`flex w-full items-center gap-3 rounded px-1 py-0.5 transition-colors ${
                    isActive ? "bg-primary/10" : "hover:bg-muted"
                  }`}
                >
                  <span
                    className={`w-10 shrink-0 text-left text-xs font-medium ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {stars} {stars === 1 ? "star" : "stars"}
                  </span>

                  {/* Custom progress bar using primary */}
                  <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <span
                    className={`w-4 shrink-0 text-right text-xs ${
                      isActive
                        ? "font-semibold text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <Separator className="md:hidden" />

        {/* ── Center: Overall Rating ── */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Overall Rating</p>

          <div className="flex items-end gap-3">
            <span className="text-5xl leading-none font-light tracking-tighter">
              {OVERALL_RATING}
            </span>
            <div className="flex flex-col gap-1 pb-1">
              <RatingStars rating={parseFloat(OVERALL_RATING)} size={20} />
              <span className="cursor-pointer text-xs font-medium text-primary underline underline-offset-2 transition-opacity hover:opacity-75">
                {TOTAL_REVIEWS} Reviews
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            1 out of 3 (33%) reviewers recommend this product
          </p>
        </div>

        <Separator className="md:hidden" />

        {/* Review Stars */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Review this Product</p>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setSelected(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                className="border border-primary/40 p-1.5 transition-all duration-150 hover:border-primary hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
              >
                <StarIcon
                  filled={(hovered || selected) >= star}
                  size={20}
                  interactive
                />
              </button>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Adding a review will require a valid email for verification
          </p>

          {selected > 0 && (
            <Button
              size="sm"
              className="mt-1 h-9 w-fit rounded bg-primary px-5 text-primary-foreground"
            >
              Write a Review
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
