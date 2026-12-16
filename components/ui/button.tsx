import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '#/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background motion-reduce:transition-none motion-reduce:hover:transform-none',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-white font-semibold uppercase leading-tight cursor-pointer hover:bg-[#0a5f65] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:ring-[#0E7C83]',
        default:
          'cursor-pointer rounded-3xl bg-primaryButton text-sm font-medium text-white hover:brightness-125 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:hover:brightness-75 dark:focus:ring-blue-800',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-gray-900 font-serif uppercase font-semibold leading-tight hover:bg-black hover:text-white hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-black dark:border-tealBright dark:hover:bg-tealBright dark:hover:text-ink',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'underline-offset-4 hover:underline text-primary',
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-3 rounded-md',
        md: 'px-6 py-4 rounded-md',
        lg: 'h-11 px-8 rounded-md',
        xl: 'h-[52px] px-6 py-4 rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
