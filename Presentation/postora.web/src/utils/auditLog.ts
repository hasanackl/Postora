import type { AuditSort, AuditTarget } from '../types/auditLog'

const AUDIT_TARGETS: AuditTarget[] = ['listing', 'user', 'order']

export function isAuditTarget(value: string | null): value is AuditTarget {
  return AUDIT_TARGETS.some((target) => target === value)
}

export function isAuditSort(value: string | null): value is AuditSort {
  return value === 'newest' || value === 'oldest'
}
