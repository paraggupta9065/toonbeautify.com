/**
 * Core Formatter Logic
 * Custom lightweight token-based formatter.
 */

export function formatCode(rawCode, config) {
    if (!rawCode) return "";

    // A very basic "Toon" formatter utilizing a regex scanner for demonstration.
    // In production, an AST parser is recommended.

    const { indentSize, useTabs, singleQuotes } = config;
    const indentChar = useTabs ? "\t" : " ".repeat(indentSize);

    let output = "";
    let depth = 0;

    // Normalize string quotes
    let processedCode = rawCode;
    if (singleQuotes) {
        processedCode = processedCode.replace(/"([^"]*)"/g, "'$1'");
    } else {
        processedCode = processedCode.replace(/'([^']*)'/g, '"$1"');
    }

    // A very naive basic structural formatter to prove the concept works:
    // 1. Remove extra whitespaces
    // 2. Add newlines after { and before }
    // 3. Apply indentations

    // Clean up
    processedCode = processedCode.replace(/\s+/g, " ");

    for (let i = 0; i < processedCode.length; i++) {
        const char = processedCode[i];

        if (char === '{' || char === '[') {
            output += char + "\n";
            depth++;
            output += indentChar.repeat(depth);
        } else if (char === '}' || char === ']') {
            depth--;
            output += "\n" + indentChar.repeat(depth) + char;
        } else if (char === ';' || char === ',') {
            output += char + "\n" + indentChar.repeat(depth);
        } else if (char === ':') {
            output += char;
            if (i + 1 < processedCode.length && processedCode[i + 1] !== ' ') {
                output += ' ';
            }
        } else {
            output += char;
        }
    }

    // Final cleanup of empty lines
    const lines = output.split('\n');
    const finalLines = lines.map(line => line.trimEnd()).filter(line => line.length > 0);

    return finalLines.join('\n');
}

export function minifyCode(rawCode, config) {
    if (!rawCode) return "";
    let processedCode = rawCode;
    const { singleQuotes } = config;

    if (singleQuotes) {
        processedCode = processedCode.replace(/"([^"]*)"/g, "'$1'");
    } else {
        processedCode = processedCode.replace(/'([^']*)'/g, '"$1"');
    }

    let output = "";
    let inString = false;
    let quoteChar = null;

    for (let i = 0; i < processedCode.length; i++) {
        const char = processedCode[i];
        if (!inString && (char === '"' || char === "'")) {
            inString = true;
            quoteChar = char;
            output += char;
        } else if (inString && char === quoteChar) {
            inString = false;
            quoteChar = null;
            output += char;
        } else if (inString) {
            output += char;
        } else {
            if (!/\s/.test(char)) {
                output += char;
            }
        }
    }
    return output;
}
