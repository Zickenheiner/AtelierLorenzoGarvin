import { cn } from '@/core/utils/cn';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

const headingVariants = cva(
  'tracking-[-0.02em] text-[var(--lga-ink)] font-[var(--font-display)]',
  {
    variants: {
      level: {
        h1: 'text-[18px] leading-[40px] font-medium',
        h2: 'text-[18px] leading-[40px] font-medium',
        h3: 'text-[18px] leading-[40px] font-medium',
      },
      size: {
        default: '',
        hero: 'text-[18px] leading-[40px] tracking-[-0.03em]',
        display: 'text-[18px] leading-[40px] uppercase font-normal',
      },
    },
    defaultVariants: {
      level: 'h1',
      size: 'default',
    },
  },
);

type HeadingLevel = 'h1' | 'h2' | 'h3';

interface HeadingProps
  extends
    Omit<React.ComponentProps<'h1'>, 'level'>,
    VariantProps<typeof headingVariants> {
  as?: HeadingLevel;
}

function Heading({
  className,
  level = 'h1',
  size,
  as,
  ...props
}: HeadingProps) {
  const Tag = (as ?? level ?? 'h1') as HeadingLevel;
  return (
    <Tag
      data-slot="heading"
      data-level={level}
      data-size={size}
      className={cn(headingVariants({ level, size, className }))}
      {...props}
    />
  );
}

export { Heading, headingVariants };
export type { HeadingProps };
