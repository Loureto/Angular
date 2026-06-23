import { ValidatorBuilder } from "./validator-builder";
import { ValidationOptions } from "./validator-types";

export abstract class Validators {
  static required(options?: ValidationOptions): ValidatorBuilder {
    return new ValidatorBuilder().required(options);
  }

//   static minLength(length: number, options?: ValidationOptions): ValidatorBuilder {
//     return new ValidatorBuilder().minLength(length, options);
//   }

//   static email(options?: ValidationOptions): ValidatorBuilder {
//     return new ValidatorBuilder().email(options);
//   }
}