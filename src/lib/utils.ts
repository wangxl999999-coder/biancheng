import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getDifficultyStars(difficulty: number) {
  return '⭐'.repeat(difficulty)
}

export function getTypeColor(type: string) {
  switch (type) {
    case 'scratch':
      return 'bg-orange-100 text-orange-700'
    case 'python':
      return 'bg-blue-100 text-blue-700'
    case 'javascript':
      return 'bg-yellow-100 text-yellow-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

export function getTypeLabel(type: string) {
  switch (type) {
    case 'scratch':
      return 'Scratch'
    case 'python':
      return 'Python'
    case 'javascript':
      return 'JavaScript'
    default:
      return type
  }
}
