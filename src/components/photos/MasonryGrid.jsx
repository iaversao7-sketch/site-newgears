import * as React from 'react'
import { motion } from 'framer-motion'

import { cn } from '../../lib/utils'

const columnClassMap = {
  1: 'columns-1',
  2: 'columns-1 md:columns-2',
  3: 'columns-1 md:columns-2 xl:columns-3',
  4: 'columns-1 md:columns-2 xl:columns-4',
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const MotionDiv = motion.div

const MasonryGrid = React.forwardRef(function MasonryGrid(
  { className, columns = 3, gap = 6, children, ...props },
  ref
) {
  const columnClassName = columnClassMap[columns] || columnClassMap[3]

  return (
    <div
      ref={ref}
      style={{ columnGap: `${gap * 0.25}rem` }}
      className={cn('w-full', columnClassName, className)}
      {...props}
    >
      {React.Children.map(children, (child, index) => (
        <MotionDiv
          key={child?.key ?? index}
          className="mb-6 break-inside-avoid"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {child}
        </MotionDiv>
      ))}
    </div>
  )
})

export { MasonryGrid }
