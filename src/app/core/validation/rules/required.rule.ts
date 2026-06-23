import { ValidationError, ValidationOptions, ValidatorFn } from "../validator-types";

export function required(options?: ValidationOptions): ValidatorFn {
  return (value: any): ValidationError | null => {
    if (value === null || value === undefined || value === '') {
        return {
            rule: 'required',
            message: options?.message
        };
    }
    
    return null;
  }
}