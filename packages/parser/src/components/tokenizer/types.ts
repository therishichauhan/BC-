export interface Token {
  type: string;
  value: string;
}

export interface TokenizerInterface {
  init(string: string): void;
  hasMoreTokens(): boolean;
  getNextToken(): Token | null;
}
