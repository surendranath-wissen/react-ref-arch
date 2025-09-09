import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export * from './http';
export * from './time/get-time-ago';
export * from './form';

// Configured according to docs of shadcn ui https://ui.shadcn.com/docs/installation/manual
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
