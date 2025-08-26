import { NodeType } from "../../../constants/constants";

export interface ASTNode {
  type: NodeType;
}

export interface Program extends ASTNode {
  type: NodeType.Program;
  body: Statement[];
}

export type Statement =
  | ExpressionStatement
  | BlockStatement
  | VariableDeclaration
  | FunctionDeclaration
  | IfStatement
  | LoopStatement
  | WhileStatement
  | ForStatement
  | ReturnStatement
  | BreakStatement
  | ContinueStatement
  | PrintStatement;

export interface ExpressionStatement extends ASTNode {
  type: NodeType.ExpressionStatement;
  expression: Expression;
}

export interface BlockStatement extends ASTNode {
  type: NodeType.BlockStatement;
  body: Statement[];
}

export interface VariableDeclaration extends ASTNode {
  type: NodeType.VariableDeclaration;
  identifier: Identifier;
  init?: Expression;
}

export interface FunctionDeclaration extends ASTNode {
  type: NodeType.FunctionDeclaration;
  name: Identifier;
  params: Identifier[];
  body: BlockStatement;
}

export interface IfStatement extends ASTNode {
  type: NodeType.IfStatement;
  test: Expression;
  consequent: Statement;
  alternate?: Statement;
}

export interface LoopStatement extends ASTNode {
  type: NodeType.LoopStatement;
  iterations: Expression;
  body: Statement;
}

export interface WhileStatement extends ASTNode {
  type: NodeType.WhileStatement;
  test: Expression;
  body: Statement;
}

export interface ForStatement extends ASTNode {
  type: NodeType.ForStatement;
  init?: VariableDeclaration | Expression;
  test?: Expression;
  update?: Expression;
  body: Statement;
}

export interface ReturnStatement extends ASTNode {
  type: NodeType.ReturnStatement;
  argument?: Expression;
}

export interface BreakStatement extends ASTNode {
  type: NodeType.BreakStatement;
}

export interface ContinueStatement extends ASTNode {
  type: NodeType.ContinueStatement;
}

export interface PrintStatement extends ASTNode {
  type: NodeType.PrintStatement;
  expressions: Expression[];
}

export type Expression =
  | BinaryExpression
  | AssignmentExpression
  | Identifier
  | NumericLiteral
  | StringLiteral
  | BooleanLiteral
  | NullLiteral;

export interface BinaryExpression extends ASTNode {
  type: NodeType.BinaryExpression;
  operator: string;
  left: Expression;
  right: Expression;
}

export interface AssignmentExpression extends ASTNode {
  type: NodeType.AssignmentExpression;
  operator: string;
  left: Identifier;
  right: Expression;
}

export interface Identifier extends ASTNode {
  type: NodeType.Identifier;
  name: string;
}

export interface NumericLiteral extends ASTNode {
  type: NodeType.NumericLiteral;
  value: number;
}

export interface StringLiteral extends ASTNode {
  type: NodeType.StringLiteral;
  value: string;
}

export interface BooleanLiteral extends ASTNode {
  type: NodeType.BooleanLiteral;
  value: boolean;
}

export interface NullLiteral extends ASTNode {
  type: NodeType.NullLiteral;
  value: null;
}
