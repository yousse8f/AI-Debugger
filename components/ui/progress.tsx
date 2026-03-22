import * as React from "react"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, ...props }, ref) => (
    <div
      ref={ref}
      className={`w-full bg-gray-200 rounded-full h-4 ${className}`}
      {...props}
    />
  )
)
Progress.displayName = "Progress"

export { Progress }
