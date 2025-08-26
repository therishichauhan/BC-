import Parser from "../components/parser";

export default class BcppLangModule {
  static getParser(): Parser {
    return new Parser();
  }
}
