import BcppLangModule from "./module/bcppLangModule";

export { NodeType } from "./constants/constants";
export type { 
  ASTNode,
  Program,
  Statement,
  Expression,
  VariableDeclaration,
  FunctionDeclaration,
  IfStatement,
  LoopStatement,
  PrintStatement,
  ReturnStatement,
  BreakStatement,
  ContinueStatement,
  BlockStatement,
  ExpressionStatement,
  BinaryExpression,
  AssignmentExpression,
  Identifier,
  NumericLiteral,
  StringLiteral,
  BooleanLiteral,
  NullLiteral
} from "./components/parser/types/nodeTypes";
export default BcppLangModule.getParser();
