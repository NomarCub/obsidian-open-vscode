# Open vault in VS Code

This plugin for [Obsidian](https://obsidian.md/) makes a ribbon button, a command, and a file explorer context menu to open your vault, files or folders in Visual Studio Code.

It has to methods to achieve this:

- Exec method (default): launches VS Code with the `code` command with Node.js's `exec()` `child_process` functionality.
- URL method: opens VS Code using a `vscode://` URL

It's functionality might also be achievable using other plugins like [Shell commands](https://github.com/Taitava/obsidian-shellcommands) + [Commander](https://github.com/jsmorabito/obsidian-commander), [Buttons](https://github.com/shabegom/buttons), [Meta Bind](https://github.com/mProjectsCode/obsidian-meta-bind-plugin).

You can use VS Code for various purposes with your vault, such as for git version control, markdown formatting with [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode), linting with [markdownlint](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint), [mass formatting files](https://marketplace.visualstudio.com/items?itemName=jbockle.jbockle-format-files) and more.

![video showcase](https://user-images.githubusercontent.com/5298006/125867690-c11f4396-e31b-4232-9ea5-822bf729df9a.gif)

Context menu in file navigation.  
![context menu](https://github.com/user-attachments/assets/a3ba9046-2263-41cf-bdc5-706b95484aba)

The context menu entry also appears in [Notebook Navigator](https://github.com/johansan/notebook-navigator), on both files and folders, when that plugin is installed (see [implementation details](src/notebook-navigator.ts)).

The icons work with light and dark mode.

![light and dark](https://user-images.githubusercontent.com/5298006/125868293-96c6f541-0604-4238-9fc3-05ff6c2e08df.gif)

You can also use it as a command and assign hotkeys to it. You can disable the ribbon button in settings.
![command](https://user-images.githubusercontent.com/5298006/125869408-d39d870b-ab4f-42d0-b915-b6abc1e617d5.png)

## Prerequisites

### Exec method

You need to be able to launch VS Code from the command line.

- Either the `code` command needs to be on your path. Most VS Code installers handle this.
  - Special steps needed for macOS: [Visual Studio Code on macOS > Launch from the command line](https://code.visualstudio.com/docs/setup/mac#_launch-vs-code-from-the-command-line)
- Or the full path to the VS Code executable is required.
  - This is generally `/usr/local/bin/code`.
  - If you installed VS Code via Homebrew it will be `/opt/homebrew/bin`.
- Some package managers, like [Flatpak](https://github.com/NomarCub/obsidian-open-vscode/issues/11) limit what Obsidian can do. You'll have to make sure Obsidian can access VS Code and has the capability to spawn a child process.
- [See other workarounds and discussion](https://github.com/NomarCub/obsidian-open-vscode/issues/3)
- See also VS Code's [core command line options](https://code.visualstudio.com/docs/configure/command-line#_core-cli-options).

### URL method

Your system needs to have already registered VS Code for the `vscode://` URI scheme. This is done automatically for normal installs by VS Code.

The first time you use the URL method for opening, VS Code displays a confirmation dialog for security reasons (that you just can hit enter on).

See more in VS Code's docs: [Opening VS Code with URLs](https://code.visualstudio.com/docs/configure/command-line#_opening-vs-code-with-urls).

## Settings

- **Display ribbon icon** (enable / disable)
- **Open method**: Choose how to open VS Code: Execute command / URL
- **Display "Open in VS Code" option for files/folders**: Toggle this off to hide the "Open in VS Code" option when right-clicking a file/folder.
- **Open vault first**: Open the vault before opening the selected file or folder (for the URL method only).

### Templates

You can modify what command or URL to use for the Obsidian command and ribbon (global), or for files and folders.  
You can use the following variables: `{{vaultpath}}` (absolute), `{{filepath}}` (relative), `{{folderpath}}` (relative), `{{line}}` and `{{ch}}`.  

See the default templates in the plugin's settings.  
**Template example**: The default global exec template is `code "{{vaultpath}}" "{{vaultpath}}/{{filepath}}"`, which opens the current file (if there is one) in the workspace that is the vault's root folder. This gets expanded to be executed in your shell as `code "C:\Users\YourUser\Documents\vault" "C:\Users\YourUser\Documents\vault/Note.md"`.  
If you want to jump to the line (and character), you can use `code -g "{{vaultpath}}" "{{vaultpath}}/{{filepath}}:{{line}}:{{ch}}`.  
See also: [VS Code CLI - Opening Files and Folders](https://code.visualstudio.com/docs/configure/command-line#_opening-files-and-folders).

You can modify both the exec and URL templates any way you choose, which can enable stuff like using VS Code Insiders, VSCodium, or other VS Code variants.

You can replace "{{vaultpath}}" with an absolute path to a ".code-workspace" file if you prefer to use a [multi-root workspace](https://code.visualstudio.com/docs/editing/workspaces/workspaces#_multi-root-workspaces).  

## Installation

Install through the official Obsidian Community site: [Obsidian Plugins - Open vault in VS Code](https://community.obsidian.md/plugins/open-vscode).

You can also install the plugin via the Community Plugins tab within the Obsidian app.

You can also install the plugin manually by copying a release to your `.obsidian/plugins/open-vscode` folder.

## This plugin on other sites

[Obsidian Stats page](https://www.moritzjung.dev/obsidian-stats/plugins/open-vscode/)  
[Obsidian Hub page](https://publish.obsidian.md/hub/02+-+Community+Expansions/02.05+All+Community+Expansions/Plugins/open-vscode)

## Development

This plugin follows the structure of the [Obsidian Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin), see further details there.  

### Contributing

Contributions are welcome, with or without a software development background!

Consider first opening an issue describing your problem or proposal *before* opening a pull request with code changes.

LLM usage for contributions is allowed, but disclosure is mandatory. Using LLMs directly is forbidden for text that people will read, including issue or PR descriptions or text in the plugin. (Inspired by the [Rust LLM usage policy](https://forge.rust-lang.org/policies/llm-usage.html#summary)).

## Credits

Original plugin by [NomarCub](https://github.com/NomarCub).  
If you like this plugin you can sponsor me here on GitHub: [![Sponsor NomarCub](https://img.shields.io/static/v1?label=Sponsor%20NomarCub&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86)](https://github.com/sponsors/NomarCub), on Ko-fi here: <https://ko-fi.com/nomarcub>, or on PayPal here: [![Paypal](https://img.shields.io/badge/paypal-nomarcub-yellow?style=social&logo=paypal)](https://paypal.me/nomarcub).

- [Toggle ribbon setting](https://github.com/NomarCub/obsidian-open-vscode/pull/1) by [Ozan Tellioglu](https://github.com/ozntel).
- [UseURL: open file in workspace](https://github.com/NomarCub/obsidian-open-vscode/pull/5) [feature](https://github.com/NomarCub/obsidian-open-vscode/pull/7) and restructure by [Tim Osborn](https://github.com/ptim).
- [Go to line support](https://github.com/NomarCub/obsidian-open-vscode/pull/13) by [Moy](https://github.com/Moyf).
- [File explorer context menu](https://github.com/NomarCub/obsidian-open-vscode/pull/15) by [Quinn McHugh](https://github.com/quinn-p-mchugh).
- [Notebook Navigator integration](https://github.com/NomarCub/obsidian-open-vscode/pull/32) by [sbstnslg](https://github.com/sbstnslg).

Thank you to the makers of the [DEVONlink](https://github.com/ryanjamurphy/DEVONlink-obsidian) plugin, as it was a great starting point for working with ribbon icons in Obsidian.
