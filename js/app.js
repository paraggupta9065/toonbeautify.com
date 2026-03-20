import { initUI } from './ui.js';
import { setupEditor } from './editor.js';
import { formatCode, minifyCode } from './formatter.js';

export const APP_STATE = {
    config: { indentSize: 2, useTabs: false, singleQuotes: false }
};

document.addEventListener("DOMContentLoaded", () => {
    initUI();
    const textarea = document.getElementById("raw-input");
    const outputPre = document.getElementById("output-pre");
    
    setupEditor(textarea, outputPre);

    const performFormat = () => {
        const raw = textarea.value;
        const formatted = formatCode(raw, APP_STATE.config);
        outputPre.innerHTML = highlightSyntax(formatted);
        
        // Update Output line numbers
        const outputLines = document.getElementById("output-line-numbers");
        if (outputLines) {
            const lineCount = formatted.split('\n').length;
            let html = "";
            for(let i=1; i<=lineCount; i++) html += `<span>${i}</span>`;
            outputLines.innerHTML = html;
        }
    };

    const formatBtn = document.getElementById("btn-format");
    if (formatBtn) formatBtn.addEventListener("click", performFormat);
    
    const formatBtnMobile = document.getElementById("btn-format-mobile");
    if (formatBtnMobile) formatBtnMobile.addEventListener("click", () => {
        performFormat();
        // Hide drawer if clicked on mobile (if we reintroduce mobile sidebar)
        const drawer = document.getElementById('mobile-drawer');
        if (drawer) drawer.classList.add('hidden');
    });

    const minifyBtn = document.getElementById("btn-minify");
    if (minifyBtn) {
        minifyBtn.addEventListener("click", () => {
            const raw = textarea.value;
            const minified = minifyCode(raw, APP_STATE.config);
            outputPre.innerHTML = highlightSyntax(minified);
            
            const outputLines = document.getElementById("output-line-numbers");
            if (outputLines) {
                const lineCount = minified.split('\n').length;
                let html = "";
                for(let i=1; i<=lineCount; i++) html += `<span>${i}</span>`;
                outputLines.innerHTML = html;
            }
        });
    }

    const uploadBtn = document.getElementById("btn-upload");
    if (uploadBtn) {
        uploadBtn.addEventListener("click", () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.toon,.json,.txt';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (e) => {
                    textarea.value = e.target.result;
                    textarea.dispatchEvent(new Event('input'));
                    performFormat();
                };
                reader.readAsText(file);
            };
            input.click();
        });
    }

    const downloadBtn = document.getElementById("btn-download");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            const outputText = outputPre.innerText || outputPre.textContent;
            const blob = new Blob([outputText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'formatted.toon';
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    const copyBtn = document.getElementById("btn-copy");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const outputText = outputPre.innerText || outputPre.textContent;
            try {
                await navigator.clipboard.writeText(outputText);
                const icon = copyBtn.querySelector('.material-symbols-outlined');
                if (icon) {
                    const oldIcon = icon.innerText;
                    icon.innerText = 'check';
                    setTimeout(() => icon.innerText = oldIcon, 2000);
                }
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    }

    const clearBtn = document.getElementById("btn-clear");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            textarea.value = '';
            outputPre.innerHTML = '';
            textarea.dispatchEvent(new Event('input'));
            const outputLines = document.getElementById("output-line-numbers");
            if (outputLines) outputLines.innerHTML = '<span>1</span>';
        });
    }

    // Auto-run on load to format initial value
    performFormat();
});

export function highlightSyntax(text) {
    if (!text) return "";
    let html = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const rules = [
        { regex: /(["'])(.*?)\1/g, class: "tok-string" },
        { regex: /\b(function|return|let|const|var|if|else|for|while|import|export|class|new)\b/g, class: "tok-keyword" },
        { regex: /\b(\d+(\.\d*)?)\b/g, class: "tok-number" },
        { regex: /\b(true|false|null|undefined)\b/g, class: "tok-keyword" },
        { regex: /([a-zA-Z0-9_]+)(?=\s*:)/g, class: "tok-key" },
        { regex: /([{}[\]])/g, class: "tok-bracket" }
    ];
    rules.forEach(rule => {
        html = html.replace(rule.regex, `<span class="${rule.class}">$&</span>`);
    });
    return html;
}
