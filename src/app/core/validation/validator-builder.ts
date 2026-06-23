import { required } from "./rules/rules";
import { ValidationOptions, ValidatorFn } from "./validator-types";


export class ValidatorBuilder {
  private readonly _validators: ValidatorFn[] = [];

  protected add(validator: ValidatorFn): this {
    this._validators.push(validator);
    return this;
  }

  get validators(): readonly ValidatorFn[] {
    return this._validators;
  }

  required(options?: ValidationOptions): this {
    return this.add(required(options));
  }

  // minLength(length: number, options?: ValidationOptions): this {
  //   return this.add(minLength(length, options));
  // }

  // email(options?: ValidationOptions): this {
  //   return this.add(email(options));
  // }
}