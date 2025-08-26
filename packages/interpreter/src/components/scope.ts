export interface VariableInfo {
  type: string;
  value: any;
}

export default class Scope {
  private variables: Map<string, VariableInfo> = new Map();
  private parent: Scope | null = null;

  constructor(parent: Scope | null = null) {
    this.parent = parent;
  }

  define(name: string, type: string, value: any): void {
    if (this.variables.has(name)) {
      throw new Error(`Variable '${name}' is already defined in this scope`);
    }
    this.variables.set(name, { type, value });
  }

  assign(name: string, value: any): void {
    if (this.variables.has(name)) {
      const varInfo = this.variables.get(name)!;
      this.variables.set(name, { type: varInfo.type, value });
      return;
    }

    if (this.parent) {
      this.parent.assign(name, value);
      return;
    }

    throw new Error(`Undefined variable: ${name}`);
  }

  lookup(name: string): VariableInfo {
    if (this.variables.has(name)) {
      return this.variables.get(name)!;
    }

    if (this.parent) {
      return this.parent.lookup(name);
    }

    throw new Error(`Undefined variable: ${name}`);
  }

  createChildScope(): Scope {
    return new Scope(this);
  }
}
