export class RuntimeException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RuntimeException";
  }
}

export class BreakException extends Error {
  constructor() {
    super("Break statement");
    this.name = "BreakException";
  }
}

export class ContinueException extends Error {
  constructor() {
    super("Continue statement");
    this.name = "ContinueException";
  }
}

export class ReturnException extends Error {
  public value: any;

  constructor(value: any) {
    super("Return statement");
    this.name = "ReturnException";
    this.value = value;
  }
}
