#!/usr/bin/env node

/**
 * DovahScript Transpiler
 * Transpiles DovahScript (.dov) files to JavaScript (.js)
 *
 * Usage: node transpiler.js <input.dov> [-o <output.js>]
 */

const fs = require('fs');
const path = require('path');

/**
 * Main transpilation function
 * Applies transformations in specific order to avoid conflicts
 */
function transpile(dovahCode) {
    let code = dovahCode;

    // Step 1: Array Methods (most specific first to avoid conflicts)
    code = code.replace(/\.lingraan/g, '.length');
    code = code.replace(/\.jahfur/g, '.map');
    code = code.replace(/\.bozeim/g, '.filter');
    code = code.replace(/\.lahvraan/g, '.reduce');
    code = code.replace(/\.enook/g, '.forEach');
    code = code.replace(/\.osos/g, '.some');
    code = code.replace(/\.pah/g, '.every');
    code = code.replace(/\.siiv/g, '.find');
    code = code.replace(/\.lost/g, '.includes');
    code = code.replace(/\.dah/g, '.push');
    code = code.replace(/\.kaap/g, '.pop');
    code = code.replace(/\.vuld/g, '.shift');
    code = code.replace(/\.vovuld/g, '.unshift');

    // Step 2: Loop Structures (complex patterns before simpler ones)
    // while loops
    code = code.replace(/kenlok waan (.+)/g, 'while ($1) {');

    // for loops with range: zuvir i gon 0 oblaan 3
    code = code.replace(/zuvir (\w+) gon (\d+) oblaan (\d+)/g, 'for (let $1 = $2; $1 < $3; $1++) {');

    // for-of loops: kenlik item voth array
    code = code.replace(/kenlik (\w+) voth (\w+)/g, 'for (let $1 of $2) {');

    // Step 3: Class Structures
    // class with extends: vorul FireDragon gesaak Dragon
    code = code.replace(/vorul (\w+) gesaak (\w+)/g, 'class $1 extends $2 {');

    // class definition: vorul Dragon
    code = code.replace(/vorul (\w+)/g, 'class $1 {');

    // class keywords
    code = code.replace(/\bmulhaan\b/g, 'static');
    code = code.replace(/\bdaar\b/g, 'this');
    code = code.replace(/\bzinul\b/g, 'super');

    // new operator: yun Dragon
    code = code.replace(/yun (\w+)/g, 'new $1');

    // Step 4: Async/Error Handling
    // async function: drem hah
    code = code.replace(/drem hah/g, 'async function');

    // await
    code = code.replace(/\bsaraan\b/g, 'await');

    // try-catch-finally
    code = code.replace(/\bunt\b/g, 'try {');
    code = code.replace(/horvutah (\w+)/g, '} catch ($1) {');
    code = code.replace(/\bundaar\b/g, '} finally {');

    // throw and Error
    code = code.replace(/\bfusk\b/g, 'throw');
    code = code.replace(/\btozein\b/g, 'Error');

    // Step 5: Conditionals (handle else-if before else)
    // else if: voz waan
    code = code.replace(/voz waan (.+)/g, '} else if ($1) {');

    // else: voz
    code = code.replace(/\bvoz\b/g, '} else {');

    // if: waan
    code = code.replace(/waan (.+)/g, 'if ($1) {');

    // Step 6: Function Declarations
    // function: hah functionName(
    code = code.replace(/hah (\w+)\s*\(/g, 'function $1(');

    // Step 7: Basic Keywords
    code = code.replace(/\bofan\b/g, 'return');
    code = code.replace(/\bgron\b/g, 'let');
    code = code.replace(/\bvahzah\b/g, 'true');
    code = code.replace(/\bnivzah\b/g, 'false');

    // null - need to be careful not to replace 'nid' in other words
    code = code.replace(/\bnid\b/g, 'null');

    // logical operators
    code = code.replace(/\bahrk\b/g, '&&');
    code = code.replace(/\buv\b/g, '||');
    code = code.replace(/\bni\b/g, '!');

    // Step 8: Convert indentation to braces
    code = convertIndentationToBraces(code);

    // Step 9: Fix class methods (post-processing)
    code = fixClassMethods(code);

    return code;
}

/**
 * Converts Python-style indentation to JavaScript braces
 * This is the most complex transformation
 */
function convertIndentationToBraces(code) {
    const lines = code.split('\n');
    const result = [];
    const indentStack = [0];

    // Helper function to get indentation level of a line
    function getIndent(line) {
        const match = line.search(/\S/);
        return match === -1 ? -1 : match;
    }

    // Helper function to check if line is code (not empty or comment)
    function isCodeLine(line) {
        const trimmed = line.trim();
        return trimmed !== '' && !trimmed.startsWith('//');
    }

    // First pass: add opening braces where needed
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Skip empty lines and comments
        if (!isCodeLine(line)) {
            continue;
        }

        // Check if next non-empty, non-comment line is more indented
        let nextIndent = -1;
        for (let j = i + 1; j < lines.length; j++) {
            if (isCodeLine(lines[j])) {
                nextIndent = getIndent(lines[j]);
                break;
            }
        }

        const currentIndent = getIndent(line);

        // If next line is more indented and current line doesn't have {, add it
        if (nextIndent > currentIndent && !trimmed.endsWith('{') && !trimmed.endsWith(';')) {
            // Don't add brace to variable declarations or simple statements
            // Only add to function declarations, class methods, etc.
            const needsBrace =
                trimmed.match(/^function\s+\w+\s*\([^)]*\)\s*$/) ||       // function declarations
                trimmed.match(/^async\s+function\s+\w+\s*\([^)]*\)\s*$/) || // async functions
                trimmed.match(/^\w+\s*\([^)]*\)\s*$/) ||                   // class methods
                trimmed.match(/^static\s+\w+\s*\([^)]*\)\s*$/);            // static methods

            if (needsBrace) {
                lines[i] = line + ' {';
            }
        }
    }

    // Second pass: add closing braces based on indentation
    let lastCodeIndent = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Always output empty lines and comments as-is
        if (!isCodeLine(line)) {
            result.push(line);
            continue;
        }

        const currentIndent = getIndent(line);
        if (currentIndent === -1) {
            result.push(line);
            continue;
        }

        // Check if this line is an else/else-if/catch/finally statement
        const isElse = trimmed.startsWith('} else');
        const isCatch = trimmed.startsWith('} catch');
        const isFinally = trimmed.startsWith('} finally');
        const hasClosingBrace = isElse || isCatch || isFinally;

        // If indent decreased from last code line, close blocks
        if (currentIndent < lastCodeIndent) {
            let bracesAdded = 0;

            while (indentStack.length > 0 && indentStack[indentStack.length - 1] > currentIndent) {
                indentStack.pop();
                const braceIndent = indentStack[indentStack.length - 1] || 0;

                // If this line already starts with }, don't add another closing brace
                if (hasClosingBrace && bracesAdded === 0) {
                    // The line already has the }, so we just need to close one block
                    bracesAdded++;
                    // Don't output a brace - the } in the statement is the closing brace
                    break;
                } else {
                    result.push(' '.repeat(braceIndent) + '}');
                    bracesAdded++;
                }
            }
        }

        // Add current line
        result.push(line);

        // Update last code indent
        lastCodeIndent = currentIndent;

        // If line ends with {, track the indentation
        if (trimmed.endsWith('{')) {
            // Look ahead to find the indentation of the next code line
            let nextIndent = -1;
            for (let j = i + 1; j < lines.length; j++) {
                if (isCodeLine(lines[j])) {
                    nextIndent = getIndent(lines[j]);
                    break;
                }
            }

            if (nextIndent > currentIndent) {
                indentStack.push(nextIndent);
            }
        }
    }

    // Close any remaining open blocks
    while (indentStack.length > 1) {
        indentStack.pop();
        const braceIndent = indentStack[indentStack.length - 1] || 0;
        result.push(' '.repeat(braceIndent) + '}');
    }

    return result.join('\n');
}

/**
 * Fix class methods: remove 'function' keyword from class methods,
 * convert constructor names, and fix super calls
 */
function fixClassMethods(code) {
    const lines = code.split('\n');
    const result = [];
    let insideClass = false;
    let currentClassName = null;
    let classIndent = 0;

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        const trimmed = line.trim();
        const indent = line.search(/\S/);

        // Detect class definition
        const classMatch = trimmed.match(/^class\s+(\w+)/);
        if (classMatch) {
            insideClass = true;
            currentClassName = classMatch[1];
            classIndent = indent;
            result.push(line);
            continue;
        }

        // Detect end of class (dedent to class level or less)
        if (insideClass && indent !== -1 && indent <= classIndent && trimmed !== '}') {
            insideClass = false;
            currentClassName = null;
        }

        // Inside a class: fix methods
        if (insideClass && trimmed !== '') {
            // Fix constructor: function ClassName(...) -> constructor(...)
            if (currentClassName) {
                const constructorPattern = new RegExp(`function ${currentClassName}\\s*\\(`);
                if (constructorPattern.test(trimmed)) {
                    line = line.replace(constructorPattern, 'constructor(');
                }
            }

            // Fix regular methods: remove 'function' keyword from method definitions
            if (trimmed.match(/^\s*function\s+\w+\s*\(/) && !trimmed.includes('constructor')) {
                line = line.replace(/function\s+/, '');
            }

            // Fix super calls: super.AnyClassName(...) -> super(...)
            line = line.replace(/super\.\w+\s*\(/g, 'super(');
        }

        result.push(line);
    }

    return result.join('\n');
}

/**
 * Parse command line arguments
 */
function parseArgs() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.error('Usage: node transpiler.js <input.dov> [-o <output.js>]');
        console.error('');
        console.error('Examples:');
        console.error('  node transpiler.js hello.dov');
        console.error('  node transpiler.js hello.dov -o output.js');
        process.exit(1);
    }

    const inputFile = args[0];
    let outputFile = null;

    // Check for -o flag
    const oIndex = args.indexOf('-o');
    if (oIndex !== -1 && args[oIndex + 1]) {
        outputFile = args[oIndex + 1];
    } else {
        // Default: replace .dov with .js
        outputFile = inputFile.replace(/\.dov$/, '.js');
    }

    return { inputFile, outputFile };
}

/**
 * Main execution
 */
function main() {
    try {
        const { inputFile, outputFile } = parseArgs();

        // Read input file
        if (!fs.existsSync(inputFile)) {
            console.error(`Error: Input file '${inputFile}' not found`);
            process.exit(1);
        }

        const dovahCode = fs.readFileSync(inputFile, 'utf8');

        // Transpile
        const jsCode = transpile(dovahCode);

        // Create output directory if it doesn't exist
        const outputDir = path.dirname(outputFile);
        if (outputDir && !fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        // Write output file
        fs.writeFileSync(outputFile, jsCode, 'utf8');

        console.log(`✓ Transpiled ${inputFile} → ${outputFile}`);

    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

// Run if executed directly
if (require.main === module) {
    main();
}

// Export for testing
module.exports = { transpile, convertIndentationToBraces };
