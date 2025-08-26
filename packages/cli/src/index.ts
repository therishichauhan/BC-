#!/usr/bin/env node

import * as fs from "fs";
import * as path from "path";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import chalk from "chalk";
import parser from "bc-plus-plus-parser";
import interpreter from "bc-plus-plus-interpreter";

const argv = yargs(hideBin(process.argv))
  .usage("Usage: $0 <file> [options]")
  .command("$0 <file>", "Execute a BC++ file", (yargs) => {
    return yargs.positional("file", {
      describe: "BC++ source file to execute",
      type: "string",
    });
  })
  .option("verbose", {
    alias: "v",
    type: "boolean",
    description: "Run with verbose logging",
    default: false,
  })
  .option("ast", {
    type: "boolean",
    description: "Print the Abstract Syntax Tree",
    default: false,
  })
  .help()
  .alias("help", "h")
  .version("0.1.0")
  .alias("version", "V")
  .parseSync();

function main() {
  const filename = argv.file as string;
  
  if (!filename) {
    console.error(chalk.red("Error: No file specified"));
    process.exit(1);
  }

  const filepath = path.resolve(filename);
  
  if (!fs.existsSync(filepath)) {
    console.error(chalk.red(`Error: File '${filename}' not found`));
    process.exit(1);
  }

  if (!filename.endsWith('.bcpp') && !filename.endsWith('.cpp')) {
    console.warn(chalk.yellow(`Warning: '${filename}' doesn't have a .bcpp or .cpp extension`));
  }

  try {
    if (argv.verbose) {
      console.log(chalk.blue(`Reading file: ${filepath}`));
    }

    const sourceCode = fs.readFileSync(filepath, "utf-8");
    
    if (argv.verbose) {
      console.log(chalk.blue("Parsing source code..."));
    }

    const ast = parser.parse(sourceCode);
    
    if (argv.ast) {
      console.log(chalk.green("Abstract Syntax Tree:"));
      console.log(JSON.stringify(ast, null, 2));
      return;
    }

    if (argv.verbose) {
      console.log(chalk.blue("Interpreting code..."));
      console.log(chalk.green("--- Output ---"));
    }

    interpreter.interpret(ast);

    if (argv.verbose) {
      console.log(chalk.green("--- End Output ---"));
      console.log(chalk.blue("Execution completed successfully"));
    }

  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error(chalk.red(`Syntax Error: ${error.message}`));
    } else if (error instanceof Error) {
      console.error(chalk.red(`Runtime Error: ${error.message}`));
    } else {
      console.error(chalk.red(`Unknown Error: ${error}`));
    }
    
    if (argv.verbose) {
      console.error(chalk.gray("Stack trace:"));
      console.error(chalk.gray(error instanceof Error ? error.stack : String(error)));
    }
    
    process.exit(1);
  }
}

function printBanner() {
  console.log(chalk.cyan(`
██████╗  ██████╗██╗  ██╗██╗  ██╗
██╔══██╗██╔════╝██║  ██║██║  ██║
██████╔╝██║     ███████║███████║
██╔══██╗██║     ╚════██║╚════██║
██████╔╝╚██████╗     ██║     ██║
╚═════╝  ╚═════╝     ╚═╝     ╚═╝

BC++ Programming Language v0.1.0
  `));
}

if (require.main === module) {
  if (argv.verbose || (!argv.file && process.argv.length === 2)) {
    printBanner();
  }
  main();
}
