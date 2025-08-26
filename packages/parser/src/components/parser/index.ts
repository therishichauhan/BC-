import Tokenizer, { TokenTypes } from "../tokenizer";
import { Token } from "../tokenizer/types";
import { 
  ASTNode, 
  Program, 
  Statement, 
  Expression,
  VariableDeclaration,
  FunctionDeclaration,
  Identifier,
  ExpressionStatement,
  BinaryExpression,
  AssignmentExpression,
  NumericLiteral,
  StringLiteral,
  BooleanLiteral,
  NullLiteral,
  PrintStatement,
  IfStatement,
  LoopStatement,
  WhileStatement,
  BlockStatement,
  ReturnStatement,
  BreakStatement,
  ContinueStatement
} from "./types/nodeTypes";
import { NodeType } from "../../constants/constants";

export default class Parser {
  private tokenizer: Tokenizer;
  private lookahead: Token | null;

  constructor() {
    this.tokenizer = new Tokenizer();
    this.lookahead = null;
  }

  parse(string: string): Program {
    this.tokenizer.init(string);
    this.lookahead = this.tokenizer.getNextToken();

    return this.Program();
  }

  private Program(): Program {
    return {
      type: NodeType.Program,
      body: this.StatementList(),
    };
  }

  private StatementList(): Statement[] {
    const statementList: Statement[] = [];

    while (this.lookahead != null) {
      statementList.push(this.Statement());
    }

    return statementList;
  }

  private Statement(): Statement {
    switch (this.lookahead?.type) {
      case TokenTypes.VAR_TYPE:
        return this.VariableDeclaration();
      case TokenTypes.FUNC_TYPE:
        return this.FunctionDeclaration();
      case TokenTypes.OPEN_CURLY_BRACE_TYPE:
        return this.BlockStatement();
      case TokenTypes.IF_TYPE:
        return this.IfStatement();
      case TokenTypes.LOOP_TYPE:
        return this.LoopStatement();
      case TokenTypes.PRINT_TYPE:
        return this.PrintStatement();
      case TokenTypes.RETURN_TYPE:
        return this.ReturnStatement();
      case TokenTypes.BREAK_TYPE:
        return this.BreakStatement();
      case TokenTypes.CONTINUE_TYPE:
        return this.ContinueStatement();
      default:
        return this.ExpressionStatement();
    }
  }

  private VariableDeclaration(): VariableDeclaration {
    this.eat(TokenTypes.VAR_TYPE); // eat 'chomu'
    const identifier = this.Identifier();
    
    let init: Expression | undefined;
    if (this.lookahead?.type === TokenTypes.SIMPLE_ASSIGN_TYPE) {
      this.eat(TokenTypes.SIMPLE_ASSIGN_TYPE);
      init = this.Expression();
    }

    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.VariableDeclaration,
      identifier,
      init,
    };
  }

  private FunctionDeclaration(): FunctionDeclaration {
    this.eat(TokenTypes.FUNC_TYPE); // eat 'sun_na_lode'
    const name = this.Identifier();
    
    this.eat(TokenTypes.OPEN_PARENTHESIS_TYPE);
    const params: Identifier[] = [];
    
    if (this.lookahead?.type !== TokenTypes.CLOSED_PARENTHESIS_TYPE) {
      params.push(this.Identifier());
      
      while (this.lookahead?.type === TokenTypes.COMMA_TYPE) {
        this.eat(TokenTypes.COMMA_TYPE);
        params.push(this.Identifier());
      }
    }
    
    this.eat(TokenTypes.CLOSED_PARENTHESIS_TYPE);
    const body = this.BlockStatement();

    return {
      type: NodeType.FunctionDeclaration,
      name,
      params,
      body,
    };
  }

  private LoopStatement(): LoopStatement {
    this.eat(TokenTypes.LOOP_TYPE); // eat 'repeat_kar_madarchod'
    this.eat(TokenTypes.OPEN_PARENTHESIS_TYPE);
    const iterations = this.Expression();
    this.eat(TokenTypes.CLOSED_PARENTHESIS_TYPE);
    const body = this.Statement();

    return {
      type: NodeType.LoopStatement,
      iterations,
      body,
    };
  }

  private BlockStatement(): BlockStatement {
    this.eat(TokenTypes.OPEN_CURLY_BRACE_TYPE);
    
    const body: Statement[] = [];
    while (this.lookahead?.type !== TokenTypes.CLOSED_CURLY_BRACE_TYPE) {
      body.push(this.Statement());
    }
    
    this.eat(TokenTypes.CLOSED_CURLY_BRACE_TYPE);

    return {
      type: NodeType.BlockStatement,
      body,
    };
  }

  private IfStatement(): IfStatement {
    this.eat(TokenTypes.IF_TYPE);
    this.eat(TokenTypes.OPEN_PARENTHESIS_TYPE);
    const test = this.Expression();
    this.eat(TokenTypes.CLOSED_PARENTHESIS_TYPE);
    const consequent = this.Statement();
    
    let alternate: Statement | undefined;
    if (this.lookahead?.type === TokenTypes.ELSE_TYPE) {
      this.eat(TokenTypes.ELSE_TYPE);
      alternate = this.Statement();
    }

    return {
      type: NodeType.IfStatement,
      test,
      consequent,
      alternate,
    };
  }

  // Removed WhileStatement - using LoopStatement instead

  private PrintStatement(): PrintStatement {
    this.eat(TokenTypes.PRINT_TYPE); // eat 'bol_na_bsdk'
    this.eat(TokenTypes.OPEN_PARENTHESIS_TYPE);
    
    const expressions: Expression[] = [];
    
    if (this.lookahead?.type !== TokenTypes.CLOSED_PARENTHESIS_TYPE) {
      expressions.push(this.Expression());
      
      while (this.lookahead?.type === TokenTypes.COMMA_TYPE) {
        this.eat(TokenTypes.COMMA_TYPE);
        expressions.push(this.Expression());
      }
    }
    
    this.eat(TokenTypes.CLOSED_PARENTHESIS_TYPE);
    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.PrintStatement,
      expressions,
    };
  }

  private ReturnStatement(): ReturnStatement {
    this.eat(TokenTypes.RETURN_TYPE);
    
    let argument: Expression | undefined;
    if (this.lookahead?.type !== TokenTypes.SEMI_COLON_TYPE) {
      argument = this.Expression();
    }
    
    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.ReturnStatement,
      argument,
    };
  }

  private BreakStatement(): BreakStatement {
    this.eat(TokenTypes.BREAK_TYPE);
    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.BreakStatement,
    };
  }

  private ContinueStatement(): ContinueStatement {
    this.eat(TokenTypes.CONTINUE_TYPE);
    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.ContinueStatement,
    };
  }

  private ExpressionStatement(): ExpressionStatement {
    const expression = this.Expression();
    this.eat(TokenTypes.SEMI_COLON_TYPE);

    return {
      type: NodeType.ExpressionStatement,
      expression,
    };
  }

  private Expression(): Expression {
    return this.AssignmentExpression();
  }

  private AssignmentExpression(): Expression {
    const left = this.LogicalORExpression();

    if (!this.isAssignmentOperator(this.lookahead?.type)) {
      return left;
    }

    const operator = this.eat(this.lookahead?.type as string).value;
    const right = this.AssignmentExpression();

    return {
      type: NodeType.AssignmentExpression,
      operator,
      left: left as Identifier,
      right,
    };
  }

  private LogicalORExpression(): Expression {
    let left = this.LogicalANDExpression();

    while (this.lookahead?.type === TokenTypes.LOGICAL_OR) {
      const operator = this.eat(TokenTypes.LOGICAL_OR).value;
      const right = this.LogicalANDExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private LogicalANDExpression(): Expression {
    let left = this.EqualityExpression();

    while (this.lookahead?.type === TokenTypes.LOGICAL_AND) {
      const operator = this.eat(TokenTypes.LOGICAL_AND).value;
      const right = this.EqualityExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private EqualityExpression(): Expression {
    let left = this.RelationalExpression();

    while (this.lookahead?.type === TokenTypes.EQUALITY_OPERATOR) {
      const operator = this.eat(TokenTypes.EQUALITY_OPERATOR).value;
      const right = this.RelationalExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private RelationalExpression(): Expression {
    let left = this.AdditiveExpression();

    while (this.lookahead?.type === TokenTypes.RELATIONAL_OPERATOR) {
      const operator = this.eat(TokenTypes.RELATIONAL_OPERATOR).value;
      const right = this.AdditiveExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private AdditiveExpression(): Expression {
    let left = this.MultiplicativeExpression();

    while (this.lookahead?.type === TokenTypes.ADDITIVE_OPERATOR_TYPE) {
      const operator = this.eat(TokenTypes.ADDITIVE_OPERATOR_TYPE).value;
      const right = this.MultiplicativeExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private MultiplicativeExpression(): Expression {
    let left = this.PrimaryExpression();

    while (this.lookahead?.type === TokenTypes.MULTIPLICATIVE_OPERATOR_TYPE) {
      const operator = this.eat(TokenTypes.MULTIPLICATIVE_OPERATOR_TYPE).value;
      const right = this.PrimaryExpression();

      left = {
        type: NodeType.BinaryExpression,
        operator,
        left,
        right,
      };
    }

    return left;
  }

  private PrimaryExpression(): Expression {
    switch (this.lookahead?.type) {
      case TokenTypes.OPEN_PARENTHESIS_TYPE:
        return this.ParenthesizedExpression();
      case TokenTypes.NUMBER_TYPE:
        return this.NumericLiteral();
      case TokenTypes.STRING_TYPE:
        return this.StringLiteral();
      case TokenTypes.TRUE_TYPE:
      case TokenTypes.FALSE_TYPE:
        return this.BooleanLiteral();
      case TokenTypes.NULL_POINTER:
        return this.NullLiteral();
      case TokenTypes.IDENTIFIER_TYPE:
        return this.Identifier();
      default:
        throw new SyntaxError(`Unexpected token: ${this.lookahead?.value}`);
    }
  }

  private ParenthesizedExpression(): Expression {
    this.eat(TokenTypes.OPEN_PARENTHESIS_TYPE);
    const expression = this.Expression();
    this.eat(TokenTypes.CLOSED_PARENTHESIS_TYPE);
    return expression;
  }

  private NumericLiteral(): NumericLiteral {
    const token = this.eat(TokenTypes.NUMBER_TYPE);
    return {
      type: NodeType.NumericLiteral,
      value: Number(token.value),
    };
  }

  private StringLiteral(): StringLiteral {
    const token = this.eat(TokenTypes.STRING_TYPE);
    return {
      type: NodeType.StringLiteral,
      value: token.value.slice(1, -1), // Remove quotes
    };
  }

  private BooleanLiteral(): BooleanLiteral {
    const token = this.eat(this.lookahead?.type as string);
    return {
      type: NodeType.BooleanLiteral,
      value: token.value === "true",
    };
  }

  private NullLiteral(): NullLiteral {
    this.eat(TokenTypes.NULL_POINTER);
    return {
      type: NodeType.NullLiteral,
      value: null,
    };
  }

  private Identifier(): Identifier {
    const token = this.eat(TokenTypes.IDENTIFIER_TYPE);
    return {
      type: NodeType.Identifier,
      name: token.value,
    };
  }

  private isAssignmentOperator(tokenType: string | undefined): boolean {
    return tokenType === TokenTypes.SIMPLE_ASSIGN_TYPE || 
           tokenType === TokenTypes.COMPLEX_ASSIGN_TYPE;
  }

  private eat(tokenType: string): Token {
    const token = this.lookahead;

    if (token == null) {
      throw new SyntaxError(`Unexpected end of input, expected: "${tokenType}"`);
    }

    if (token.type !== tokenType) {
      throw new SyntaxError(`Unexpected token: "${token.value}", expected: "${tokenType}"`);
    }

    this.lookahead = this.tokenizer.getNextToken();
    return token;
  }
}
