# Smart Fold 0.0.2

Smart Fold automatically detects the folding nesting level at the cursor.
There is no level setting to configure.

## Use

1. Place the cursor on the function or block you want to use as the reference.
2. Run **Smart Fold: Fold at Current Region Level** from the Command Palette,
   or press `Ctrl+Alt+F` (Windows/Linux).
3. Smart Fold asks VS Code to fold at the detected level.

The detected level comes from the folding ranges supplied by the active
language's folding-range provider.

## Change the keyboard shortcut

Open **Preferences: Open Keyboard Shortcuts**, search for
`Smart Fold: Fold at Current Region Level`, and assign your preferred key.

Or edit `keybindings.json`:

```json
[
  {
    "key": "alt+f",
    "command": "smartFold.foldAtCursorLevel",
    "when": "editorTextFocus"
  }
]
```

## Build and test

```bash
npm install
npm run compile
```

Then press `F5` to launch an Extension Development Host.

## Mouse gesture limitation

VS Code's public extension API does not expose a general editor mouse-click
event. An extension therefore cannot directly replace built-in Alt+Click.
The command can be run with a configurable keyboard shortcut after placing
the cursor on the target function/block.
