
# Smart Fold 0.0.3

Smart Fold automatically detects the folding nesting level at the cursor.

It supports both folding and unfolding at the detected level.
There is no level setting to configure.

## Use

1. Place the cursor on the function or block you want to use as the reference.

2. Run either command from the Command Palette:

   - **Smart Fold: Fold at Current Region Level**
   - **Smart Fold: Unfold at Current Region Level**

### Default Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + Alt + F` | Fold at current region level |
| `Ctrl + Alt + G` | Unfold at current region level |

The detected level comes from the folding ranges supplied by
the active language's folding-range provider.

## Change the keyboard shortcuts

Open **Preferences: Open Keyboard Shortcuts**.

Search for:

- `Smart Fold: Fold at Current Region Level`
- `Smart Fold: Unfold at Current Region Level`

Assign your preferred keyboard shortcuts.

Alternatively, edit `keybindings.json`:

```json
[
  {
    "key": "ctrl+alt+f",
    "command": "smartFold.foldAtCursorLevel",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+alt+g",
    "command": "smartFold.unfoldAtCursorLevel",
    "when": "editorTextFocus"
  }
]
```

## Build and test

```bash
npm install
npm run compile
```

Press `F5` to launch an Extension Development Host.

## Mouse gesture limitation

VS Code's public extension API does not expose a general editor
mouse-click event. An extension therefore cannot directly replace
built-in Alt+Click.

The commands can be run with configurable keyboard shortcuts
after placing the cursor on the target function or block.
