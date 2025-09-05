import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short", 
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export function formatPercentage(value: number) {
  return `${(value * 100).toFixed(1)}%`
}

export function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case 'pass':
    case 'passed':
    case 'success':
      return 'success'
    case 'fail':
    case 'failed':
    case 'error':
      return 'error'
    case 'warning':
    case 'warn':
      return 'warning'
    case 'pending':
    case 'running':
      return 'secondary'
    default:
      return 'default'
  }
}

export function generateId() {
  return Math.random().toString(36).substr(2, 9)
}

export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}