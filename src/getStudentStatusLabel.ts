export type StudentStatus = 'active' | 'inactive';

export function getStudentStatusLabel(status: StudentStatus): string {
  switch (status) {
    case 'active':
      return 'Active Student';
    case 'inactive':
      return 'Inactive Student';
    default: {
      // Exhaustiveness check: if a new status is ever added to
      // StudentStatus without updating this function, TypeScript
      // will flag `status` as not being of type `never` here.
      const exhaustiveCheck: never = status;
      return exhaustiveCheck;
    }
  }
}

export function getStudentStatusLabelSafe(value: unknown): string {
  if (typeof value !== 'string') {
    return 'Unknown Status';
  }

  const normalized = value.toLowerCase();

  if (normalized === 'active' || normalized === 'inactive') {
    return getStudentStatusLabel(normalized);
  }

  return 'Unknown Status';
}
