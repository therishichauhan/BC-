import InterpreterModule from "./module/interpreterModule";

export { RuntimeException, BreakException, ContinueException, ReturnException } from "./exceptions";
export default InterpreterModule.getInterpreter();
