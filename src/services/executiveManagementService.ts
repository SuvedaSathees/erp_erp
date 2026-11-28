// Default Executive Review registers; each environment's saved copy lives in the
// "executive-management.executive-review" module dataset.

export const EXEC_DECISIONS: { id: number; text: string; owner: string; dueDate: string; status: string }[] = [];

export const EXEC_ACTIONS: { id: number; text: string; owner: string; dueDate: string; progress: number; status: string }[] = [];
