import { SPEC, TokenTypes } from "../../constants/bcppLangSpec";
import { Token, TokenizerInterface } from "./types";

export default class Tokenizer implements TokenizerInterface {
  private string: string;
  private cursor: number;

  constructor() {
    this.string = "";
    this.cursor = 0;
  }

  init(string: string): void {
    this.string = string;
    this.cursor = 0;
  }

  hasMoreTokens(): boolean {
    return this.cursor < this.string.length;
  }

  getNextToken(): Token | null {
    if (!this.hasMoreTokens()) {
      return null;
    }

    const string = this.string.slice(this.cursor);

    for (const { regex, tokenType } of SPEC) {
      const tokenValue = this.match(regex, string);

      if (tokenValue == null) {
        continue;
      }

      if (tokenType == null) {
        return this.getNextToken();
      }

      return {
        type: tokenType,
        value: tokenValue,
      };
    }

    throw new SyntaxError(`Unexpected token: "${string[0]}"`);
  }

  private match(regex: RegExp, string: string): string | null {
    const matched = regex.exec(string);
    if (matched == null) {
      return null;
    }

    this.cursor += matched[0].length;
    return matched[0];
  }
}

export { TokenTypes };
