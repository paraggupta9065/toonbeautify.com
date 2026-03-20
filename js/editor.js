export function setupEditor(textarea, outputPre) {
    const inputLineNumbers = document.getElementById("input-line-numbers");
    
    const updateLines = () => {
        const lines = textarea.value.split('\n').length;
        let html = "";
        for(let i=1; i<=lines; i++) html += `<span>${i}</span>`;
        if (inputLineNumbers) inputLineNumbers.innerHTML = html || "<span>1</span>";
    };

    textarea.addEventListener("input", updateLines);

    textarea.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            const indent = "  "; 
            this.value = this.value.substring(0, start) + indent + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + indent.length;
            updateLines();
        }
    });

    // Handle Ctrl+Enter to Format
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            const formatBtn = document.getElementById("btn-format");
            if(formatBtn) formatBtn.click();
        }
    });

    // initial setup
    updateLines();
}
