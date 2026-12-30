"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
/**
 * Smart Fold detects how deeply the cursor is nested inside the document's
 * folding ranges, then asks VS Code to fold at that level.
 *
 * No folding-level setting is required: the level is inferred from the
 * cursor's current line every time the command runs.
 */
function activate(context) {
    const command = vscode.commands.registerCommand('smartFold.foldAtCursorLevel', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('Smart Fold: Open a text editor first.');
            return;
        }
        const line = editor.selection.active.line;
        try {
            const ranges = await vscode.commands.executeCommand('vscode.executeFoldingRangeProvider', editor.document.uri);
            if (!ranges || ranges.length === 0) {
                vscode.window.showInformationMessage('Smart Fold: No folding regions were found for this document.');
                return;
            }
            // Every folding range containing the cursor contributes one
            // nesting level. For well-formed nested ranges, this gives the
            // level of the region at the cursor.
            const containingRanges = ranges.filter(range => range.start <= line && line <= range.end);
            if (containingRanges.length === 0) {
                vscode.window.showInformationMessage('Smart Fold: Place the cursor on or inside a foldable region.');
                return;
            }
            const level = Math.min(9, containingRanges.length);
            await vscode.commands.executeCommand(`editor.foldLevel${level}`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            vscode.window.showErrorMessage(`Smart Fold failed: ${message}`);
        }
    });
    context.subscriptions.push(command);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map