
export type ValidationOptions = {
  message?: string;
}

export type ValidationError = {
  rule: string;
  message?: string;
}

export type ValidatorFn<T = any> = (value: T) => ValidationError | null;