# BC++ Programming Language

<p align="center">
  <b>BC++ is a unique programming language with Hindi/Hinglish keywords, implemented in TypeScript.</b>
</p>

<p align="center">
  <em>A fun, educational programming language that uses Hindi/Hinglish slang for keywords!</em>
</p>

## Quick Start

```bash
# Clone and setup
npm install

# Build packages (in order)
cd packages/parser && npm run build
cd ../interpreter && npm run build
cd ../cli && npm run build
cd ../..

# Run BC++ programs
node packages/cli/bin/index.js examples/proper-hello-world.bcpp
```

## Example

```bcpp
chomu x = 10;
chomu y = 20;
chomu sum = x + y;

bol_na_bsdk("Hello from BC++!");
bol_na_bsdk("x =", x);
bol_na_bsdk("y =", y);
bol_na_bsdk("x + y =", sum);

agar_bsdk (sum > 25) {
    bol_na_bsdk("Sum is greater than 25!");
} warna_mc {
    bol_na_bsdk("Sum is 25 or less.");
}

chomu counter = 1;
repeat_kar_madarchod (3) {
    bol_na_bsdk("Counter:", counter);
    counter = counter + 1;
}
```

## Language Keywords

#### Core Keywords (Hindi/Hinglish)
- `chomu` - Variable declaration
- `sun_na_lode` - Function declaration  
- `bol_na_bsdk` - Print statement
- `agar_bsdk` - If statement
- `warna_mc` - Else clause
- `repeat_kar_madarchod` - Loop statement
- `break` - Break from loop
- `continue` - Continue loop
- `return` - Return from function

## Operators

#### Arithmetic
- `+`, `-`, `*`, `/`, `%`

#### Assignment  
- `=`, `+=`, `-=`, `*=`, `/=`, `%=`

#### Comparison
- `==`, `!=`, `<`, `<=`, `>`, `>=`

#### Logical
- `&&` (AND), `||` (OR), `!` (NOT)

## CLI Options

```bash
node packages/cli/bin/index.js <file>              # Execute a BC++ file
node packages/cli/bin/index.js <file> --verbose    # Run with verbose output  
node packages/cli/bin/index.js <file> --ast        # Print the Abstract Syntax Tree
```

## Language Features

✅ **Implemented:**
- Variable declarations with `chomu`
- Print statements with `bol_na_bsdk()`
- Conditional statements (`agar_bsdk` / `warna_mc`)
- Fixed iteration loops (`repeat_kar_madarchod`)
- Arithmetic operations (`+`, `-`, `*`, `/`, `%`)
- Assignment operations (`=`, `+=`, `-=`, `*=`, `/=`, `%=`)
- Comparison operations (`==`, `!=`, `<`, `<=`, `>`, `>=`)
- Logical operations (`&&`, `||`, `!`)
- String and numeric literals
- Boolean values (`true`, `false`)
- Null values (`nullptr`)
- Comments (`//` and `/* */`)

🚧 **Planned:**
- Function declarations (`sun_na_lode`)
- More complex control flow
- Arrays and objects

## Project Structure

```
├── packages/
│   ├── parser/         # BC++ parser and tokenizer
│   ├── interpreter/    # AST interpreter  
│   └── cli/           # Command-line interface
└── examples/
    └── proper-hello-world.bcpp   # Sample BC++ program
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT License - see LICENSE file for details.