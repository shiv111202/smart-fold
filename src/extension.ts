
import * as vscode from 'vscode';

interface FoldingInfo {
  ranges: vscode.FoldingRange[];
  level: number;
}

/**
 * Detect the nesting level at the cursor.
 */
async function getCursorFoldingLevel(
  editor: vscode.TextEditor
): Promise<FoldingInfo | undefined> {

  const line = editor.selection.active.line;

  const ranges = await vscode.commands.executeCommand<vscode.FoldingRange[]>(
    'vscode.executeFoldingRangeProvider',
    editor.document.uri
  );

  if (!ranges || ranges.length === 0) {
    vscode.window.showInformationMessage(
      'Smart Fold: No folding regions were found for this document.'
    );
    return undefined;
  }

  const containingRanges = ranges.filter(
    range => range.start <= line && line <= range.end
  );

  if (containingRanges.length === 0) {
    vscode.window.showInformationMessage(
      'Smart Fold: Place the cursor on or inside a foldable region.'
    );
    return undefined;
  }

  return {
    ranges,
    level: Math.min(9, containingRanges.length)
  };
}

/**
 * Calculate the nesting depth of an individual folding range.
 */
function getRangeDepth(
  target: vscode.FoldingRange,
  ranges: vscode.FoldingRange[]
): number {

  const parentCount = ranges.filter(parent =>
    parent.start <= target.start &&
    parent.end >= target.end &&
    (
      parent.start < target.start ||
      parent.end > target.end
    )
  ).length;

  return parentCount + 1;
}

/**
 * Fold or unfold at the detected nesting level.
 */
async function executeSmartFold(
  action: 'fold' | 'unfold'
): Promise<void> {

  const editor = vscode.window.activeTextEditor;

  if (!editor) {
    vscode.window.showInformationMessage(
      'Smart Fold: Open a text editor first.'
    );
    return;
  }

  try {
    const info = await getCursorFoldingLevel(editor);

    if (!info) {
      return;
    }

    const { ranges, level } = info;

    if (action === 'fold') {

      // Preserve your existing folding logic.
      await vscode.commands.executeCommand(
        `editor.foldLevel${level}`
      );

    } else {

      // Find every region at the same nesting level.
      const targetRanges = ranges.filter(
        range => getRangeDepth(range, ranges) === level
      );

      // Get unique starting lines.
      const selectionLines = [
        ...new Set(targetRanges.map(range => range.start))
      ];

      if (selectionLines.length === 0) {
        return;
      }

      // Unfold exactly one level at all matching regions.
      await vscode.commands.executeCommand(
        'editor.unfold',
        {
          levels: 1,
          selectionLines
        }
      );
    }

  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    vscode.window.showErrorMessage(
      `Smart Fold failed: ${message}`
    );
  }
}

export function activate(context: vscode.ExtensionContext) {

  const foldCommand = vscode.commands.registerCommand(
    'smartFold.foldAtCursorLevel',
    async () => {
      await executeSmartFold('fold');
    }
  );

  const unfoldCommand = vscode.commands.registerCommand(
    'smartFold.unfoldAtCursorLevel',
    async () => {
      await executeSmartFold('unfold');
    }
  );

  context.subscriptions.push(
    foldCommand,
    unfoldCommand
  );
}

export function deactivate() {}
