document.addEventListener('DOMContentLoaded', function () {
    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = 'Enable Marathi Typing (Ctrl+M)';
    toggleBtn.type = 'button';
    toggleBtn.style.position = 'fixed';
    toggleBtn.style.bottom = '20px';
    toggleBtn.style.right = '20px';
    toggleBtn.style.zIndex = '9999';
    toggleBtn.style.padding = '10px 20px';
    toggleBtn.style.backgroundColor = '#447e9b';
    toggleBtn.style.color = 'white';
    toggleBtn.style.border = 'none';
    toggleBtn.style.borderRadius = '5px';
    toggleBtn.style.cursor = 'pointer';
    toggleBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
    document.body.appendChild(toggleBtn);

    let isEnabled = false;

    function updateVisuals() {
        toggleBtn.textContent = isEnabled ? 'Disable Marathi Typing (Ctrl+M)' : 'Enable Marathi Typing (Ctrl+M)';
        toggleBtn.style.backgroundColor = isEnabled ? '#ba2121' : '#447e9b';

        // Update active element border if it's an input
        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
            document.activeElement.style.borderColor = isEnabled ? '#ba2121' : '';
            document.activeElement.style.borderWidth = isEnabled ? '2px' : '';
        }
    }

    function toggleTransliteration() {
        isEnabled = !isEnabled;
        updateVisuals();
    }

    toggleBtn.addEventListener('click', toggleTransliteration);

    // Global Keyboard Shortcut
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
            e.preventDefault();
            toggleTransliteration();
        }
    });

    // Update visuals on focus change
    document.addEventListener('focusin', updateVisuals);

    async function transliterate(word) {
        if (!word) return word;
        try {
            const response = await fetch(`https://inputtools.google.com/request?text=${word}&itc=mr-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`);
            const data = await response.json();
            if (data[0] === 'SUCCESS' && data[1][0] && data[1][0][1] && data[1][0][1][0]) {
                return data[1][0][1][0];
            }
        } catch (e) {
            console.error('Transliteration error:', e);
        }
        return word;
    }

    function handleInput(e) {
        if (!isEnabled) return;

        // Check for Space (32) or Enter (13)
        if (e.keyCode === 32 || e.keyCode === 13) {
            const input = e.target;
            const cursorPosition = input.selectionStart;
            const text = input.value;
            const leftText = text.substring(0, cursorPosition - 1); // -1 to ignore the space just typed
            const words = leftText.split(/\s/);
            const lastWord = words[words.length - 1];

            if (lastWord && /^[a-zA-Z]+$/.test(lastWord)) {
                transliterate(lastWord).then(hindiWord => {
                    if (hindiWord !== lastWord) {
                        const newText = text.substring(0, cursorPosition - 1 - lastWord.length) +
                            hindiWord +
                            text.substring(cursorPosition - 1);

                        input.value = newText;
                        // Restore cursor position (adjusted for length difference)
                        const newCursorPos = cursorPosition - lastWord.length + hindiWord.length;
                        input.setSelectionRange(newCursorPos, newCursorPos);
                    }
                });
            }
        }
    }

    // Attach to all text inputs and textareas
    document.body.addEventListener('keyup', function (e) {
        if (e.target.tagName === 'INPUT' && e.target.type === 'text' || e.target.tagName === 'TEXTAREA') {
            handleInput(e);
        }
    });

    // CKEditor Integration
    const checkCKEditor = setInterval(() => {
        if (window.CKEDITOR) {
            clearInterval(checkCKEditor);
            for (const instanceName in CKEDITOR.instances) {
                const editor = CKEDITOR.instances[instanceName];

                editor.on('contentDom', function () {
                    // Shortcut inside CKEditor
                    editor.document.on('keydown', function (event) {
                        const nativeEvent = event.data.$;
                        if ((nativeEvent.ctrlKey || nativeEvent.metaKey) && nativeEvent.key === 'm') {
                            nativeEvent.preventDefault();
                            toggleTransliteration();
                        }
                    });

                    // Transliteration logic
                    editor.document.on('keyup', function (event) {
                        if (!isEnabled) return;
                        const nativeEvent = event.data.$;

                        if (nativeEvent.keyCode === 32 || nativeEvent.keyCode === 13) {
                            const selection = editor.getSelection();
                            const ranges = selection.getRanges();
                            if (ranges.length > 0) {
                                const range = ranges[0];
                                const startNode = range.startContainer;

                                if (startNode.type === CKEDITOR.NODE_TEXT) {
                                    const text = startNode.getText();
                                    const offset = range.startOffset;
                                    // Get text before cursor, excluding the space just typed
                                    const textBefore = text.substring(0, offset - 1);
                                    const words = textBefore.split(/\s/);
                                    const lastWord = words[words.length - 1];

                                    if (lastWord && /^[a-zA-Z]+$/.test(lastWord)) {
                                        transliterate(lastWord).then(hindiWord => {
                                            if (hindiWord !== lastWord) {
                                                const wordStartOffset = offset - 1 - lastWord.length;
                                                const replaceRange = editor.createRange();
                                                replaceRange.setStart(startNode, wordStartOffset);
                                                replaceRange.setEnd(startNode, offset - 1);
                                                replaceRange.select();
                                                editor.insertText(hindiWord);
                                                // Move cursor to end of inserted word + space
                                                // CKEditor insertText usually places cursor at end.
                                                // We just need to ensure we are past the space.
                                                // Actually, since we replaced text BEFORE the space, 
                                                // the space is still there after the cursor?
                                                // No, we selected up to offset-1. The space is at offset-1.
                                                // So space is preserved. Cursor is now between Hindi word and Space.
                                                // We might want to move it 1 char right.
                                                const newRange = editor.getSelection().getRanges()[0];
                                                newRange.setStart(startNode, newRange.startOffset + 1);
                                                newRange.setEnd(startNode, newRange.startOffset + 1);
                                                newRange.select();
                                            }
                                        });
                                    }
                                }
                            }
                        }
                    });
                });
            }
        }
    }, 1000);
});
