export abstract class Either<L, R> {
  abstract get isLeft(): boolean;

  abstract get isRight(): boolean;

  abstract fold<T>(
    onLeft: (left: L) => T,
    onRight: (right: R) => T,
  ): T;
}

export class Left<L, R> extends Either<L, R> {
  constructor(private readonly value: L) {
    super();
  }

  get isLeft(): boolean {
    return true;
  }

  get isRight(): boolean {
    return false;
  }

  fold<T>(onLeft: (left: L) => T, onRight: (right: R) => T): T {
    return onLeft(this.value);
  }
}

export class Right<L, R> extends Either<L, R> {
  constructor(private readonly value: R) {
    super();
  }

  get isLeft(): boolean {
    return false;
  }

  get isRight(): boolean {
    return true;
  }

  fold<T>(onLeft: (left: L) => T, onRight: (right: R) => T): T {
    return onRight(this.value);
  }
}

export function left<L>(
  value: L,
): Either<L, never> {
  return new Left(value);
}

export function right(): Either<never, void>;

export function right<R>(
  value: R,
): Either<never, R>;

export function right<R>(
  value?: R,
): Either<never, R | void> {
  return new Right(value as R);
}