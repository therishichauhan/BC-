import Interpreter from "../components/interpreter";

export default class InterpreterModule {
  static getInterpreter(): Interpreter {
    return new Interpreter();
  }
}
