import { ASTNode, NodeType } from "bc-plus-plus-parser";
import Scope from "./scope";
import { BreakException, ContinueException, ReturnException } from "../exceptions";

export default class Interpreter {
  private global: Scope;
  private scope: Scope;

  constructor() {
    this.global = new Scope();
    this.scope = this.global;
  }

  interpret(node: ASTNode): any {
    switch (node.type) {
      case NodeType.Program:
        return this.visitProgram(node as any);
      case NodeType.BlockStatement:
        return this.visitBlockStatement(node as any);
      case NodeType.VariableDeclaration:
        return this.visitVariableDeclaration(node as any);
      case NodeType.FunctionDeclaration:
        return this.visitFunctionDeclaration(node as any);
      case NodeType.ExpressionStatement:
        return this.visitExpressionStatement(node as any);
      case NodeType.BinaryExpression:
        return this.visitBinaryExpression(node as any);
      case NodeType.AssignmentExpression:
        return this.visitAssignmentExpression(node as any);
      case NodeType.Identifier:
        return this.visitIdentifier(node as any);
      case NodeType.NumericLiteral:
        return this.visitNumericLiteral(node as any);
      case NodeType.StringLiteral:
        return this.visitStringLiteral(node as any);
      case NodeType.BooleanLiteral:
        return this.visitBooleanLiteral(node as any);
      case NodeType.NullLiteral:
        return this.visitNullLiteral(node as any);
      case NodeType.PrintStatement:
        return this.visitPrintStatement(node as any);
      case NodeType.IfStatement:
        return this.visitIfStatement(node as any);
      case NodeType.LoopStatement:
        return this.visitLoopStatement(node as any);
      case NodeType.ReturnStatement:
        return this.visitReturnStatement(node as any);
      case NodeType.BreakStatement:
        return this.visitBreakStatement(node as any);
      case NodeType.ContinueStatement:
        return this.visitContinueStatement(node as any);
      default:
        throw new Error(`Unknown node type: ${(node as any).type}`);
    }
  }

  private visitProgram(node: any): any {
    let result: any;
    for (const statement of node.body) {
      result = this.interpret(statement);
    }
    return result;
  }

  private visitBlockStatement(node: any): any {
    const previousScope = this.scope;
    this.scope = this.scope.createChildScope();

    try {
      let result: any;
      for (const statement of node.body) {
        result = this.interpret(statement);
      }
      return result;
    } finally {
      this.scope = previousScope;
    }
  }

  private visitVariableDeclaration(node: any): any {
    const name = node.identifier.name;
    let value: any = null;

    if (node.init) {
      value = this.interpret(node.init);
    }

    const type = this.inferType(value);
    this.scope.define(name, type, value);
    return value;
  }

  private visitFunctionDeclaration(node: any): any {
    const name = node.name.name;
    const func = {
      params: node.params,
      body: node.body,
      scope: this.scope
    };
    
    this.scope.define(name, "function", func);
    return func;
  }

  private visitLoopStatement(node: any): any {
    const iterations = this.interpret(node.iterations);
    
    if (typeof iterations !== 'number' || iterations < 0) {
      throw new Error("Loop iterations must be a non-negative number");
    }

    let result: any;
    for (let i = 0; i < iterations; i++) {
      try {
        result = this.interpret(node.body);
      } catch (error: any) {
        if (error instanceof BreakException) {
          break;
        }
        if (error instanceof ContinueException) {
          continue;
        }
        throw error;
      }
    }
    
    return result;
  }

  private inferType(value: any): string {
    if (value === null || value === undefined) return "null";
    if (typeof value === "number") return "number";
    if (typeof value === "string") return "string";
    if (typeof value === "boolean") return "boolean";
    if (typeof value === "function") return "function";
    return "unknown";
  }

  private visitExpressionStatement(node: any): any {
    return this.interpret(node.expression);
  }

  private visitBinaryExpression(node: any): any {
    const left = this.interpret(node.left);
    const right = this.interpret(node.right);

    switch (node.operator) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        if (right === 0) throw new Error("Division by zero");
        return left / right;
      case "%":
        return left % right;
      case "<":
        return left < right;
      case "<=":
        return left <= right;
      case ">":
        return left > right;
      case ">=":
        return left >= right;
      case "==":
        return left === right;
      case "!=":
        return left !== right;
      case "&&":
        return left && right;
      case "||":
        return left || right;
      default:
        throw new Error(`Unknown binary operator: ${node.operator}`);
    }
  }

  private visitAssignmentExpression(node: any): any {
    const value = this.interpret(node.right);
    const name = node.left.name;

    if (node.operator === "=") {
      this.scope.assign(name, value);
    } else {
      const currentValue = this.scope.lookup(name).value;
      let newValue: any;

      switch (node.operator) {
        case "+=":
          newValue = currentValue + value;
          break;
        case "-=":
          newValue = currentValue - value;
          break;
        case "*=":
          newValue = currentValue * value;
          break;
        case "/=":
          if (value === 0) throw new Error("Division by zero");
          newValue = currentValue / value;
          break;
        case "%=":
          newValue = currentValue % value;
          break;
        default:
          throw new Error(`Unknown assignment operator: ${node.operator}`);
      }

      this.scope.assign(name, newValue);
      return newValue;
    }

    return value;
  }

  private visitIdentifier(node: any): any {
    return this.scope.lookup(node.name).value;
  }

  private visitNumericLiteral(node: any): number {
    return node.value;
  }

  private visitStringLiteral(node: any): string {
    return node.value;
  }

  private visitBooleanLiteral(node: any): boolean {
    return node.value;
  }

  private visitNullLiteral(node: any): null {
    return null;
  }

  private visitPrintStatement(node: any): void {
    const values = node.expressions.map((expr: any) => {
      const value = this.interpret(expr);
      return this.formatForOutput(value);
    });
    
    console.log(...values);
  }

  private visitIfStatement(node: any): any {
    const testResult = this.interpret(node.test);
    
    if (this.isTruthy(testResult)) {
      return this.interpret(node.consequent);
    } else if (node.alternate) {
      return this.interpret(node.alternate);
    }
  }



  private visitReturnStatement(node: any): any {
    const value = node.argument ? this.interpret(node.argument) : undefined;
    throw new ReturnException(value);
  }

  private visitBreakStatement(node: any): any {
    throw new BreakException();
  }

  private visitContinueStatement(node: any): any {
    throw new ContinueException();
  }

  private getDefaultValue(type: string): any {
    switch (type) {
      case "int":
      case "float":
      case "double":
        return 0;
      case "char":
        return "";
      case "string":
        return "";
      case "bool":
        return false;
      default:
        return null;
    }
  }

  private formatForOutput(value: any): string {
    if (typeof value === "string") {
      return value;
    } else if (value === null || value === undefined) {
      return "null";
    } else {
      return String(value);
    }
  }

  private isTruthy(value: any): boolean {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") return value.length > 0;
    if (value === null || value === undefined) return false;
    return true;
  }
}
