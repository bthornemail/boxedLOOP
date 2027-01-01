**The fastest way to run VS Code in Termux is installing** [code-server](https://github.com/coder/code-server/blob/main/docs/termux.md) **from the Termux User Repository (`tur-repo`) and opening `http://127.0.0.1:8080` in your browser.** If you specifically want Microsoft's official VS Code Server (with the official extension marketplace and `vscode.dev` tunnel), install a Linux distro inside Termux with `proot-distro` first. [[1](https://www.reddit.com/r/termux/comments/13hwh9u/official_vscode_server_with_termux_terminal_code/), [2](https://coder.com/docs/code-server/termux)]

Option 1: Native `code-server` (Fastest & Lightest)
This runs directly inside Termux without a Linux container. Use the F-Droid build of Termux rather than older Play Store builds. [[1](https://dev.to/codeledger/how-to-get-visual-studio-code-to-run-in-termux-on-android-405j/comments), [2](https://coder.com/docs/code-server/termux)]

- **Update Termux packages:**
    bash
    
    ```
    pkg update && pkg upgrade -y
    ```
    
    Use code with caution.
- **Grant storage access** (optional, if you want to edit files in shared Android folders like `Documents`): [[1](https://www.youtube.com/watch?v=LaCAnIh50Ys&t=266), [2](https://www.youtube.com/watch?v=f6g9_7tJkps&t=234)]
    bash
    
    ```
    termux-setup-storage
    ```
    
    Use code with caution.
- **Add `tur-repo` and install `code-server`:** [[1](https://coder.com/docs/code-server/termux), [2](https://www.youtube.com/watch?v=f6g9_7tJkps&t=234)]
    bash
    
    ```
    pkg install tur-repo -y
    pkg install code-server -y
    ```
    
    Use code with caution.
- **Start the server once** to generate its config file and default password: [[1](https://medium.com/@pulakitbararia/running-visual-studio-code-on-an-android-phone-with-termux-step-by-step-guide-dc181ec51ca3), [2](https://www.youtube.com/watch?v=b-ft_P5Dq7Q)]
    bash
    
    ```
    code-server
    ```
    
    Use code with caution.
- **Copy or change the password:** Open a second Termux session and view or edit `~/.config/code-server/config.yaml` (for example with `nano ~/.config/code-server/config.yaml`), then restart `code-server` if you edited it. [[1](https://www.youtube.com/watch?v=b-ft_P5Dq7Q), [2](https://www.youtube.com/watch?v=f6g9_7tJkps&t=234)]
- **Open VS Code in your browser:** Go to `http://127.0.0.1:8080` and enter your password. On Chrome or other Chromium browsers, you can use **Add to Home screen** to run it like a standalone app. [[1](https://samsunginternet.github.io/developing-on-android-phones-visual-studio-code-on-dex/), [2](https://medium.com/@pulakitbararia/running-visual-studio-code-on-an-android-phone-with-termux-step-by-step-guide-dc181ec51ca3)]

For full platform notes, see the [code-server Termux docs](https://coder.com/docs/code-server/termux). [[1](https://coder.com/docs/code-server/termux)]

Option 2: Official Microsoft VS Code Server (`code tunnel`)
Native Termux uses Android's Bionic environment, so Microsoft's official Remote-SSH server does not support Termux directly and some extensions fail platform checks. Several commenters on [Reddit (r/termux)](https://www.reddit.com/r/termux/comments/13hwh9u/official_vscode_server_with_termux_terminal_code/) report running the official CLI instead: [[1](https://www.reddit.com/r/termux/comments/1khqkv5/termuxvsbridge_run_code_from_vs_code_directly_to/), [2](https://www.reddit.com/r/termux/comments/13hwh9u/official_vscode_server_with_termux_terminal_code/), [3](https://coder.com/docs/code-server/termux)]

- **Install a Linux container** via `proot-distro` (such as Arch Linux) and log into it.
- **Install build/basic tools** (`base-devel`, plus `git` and `openssh` if needed).
- **Download the matching VS Code CLI binary** for your device architecture (`arm64` on most modern Android phones; also available for `x64` and `armhf`) from `https://update.code.visualstudio.com/latest/cli-linux-arm64/stable` and place it in `/usr/local/bin`.
- **Start the tunnel:** Run `code tunnel` and connect from any browser via `https://vscode.dev`. [[1](https://www.reddit.com/r/termux/comments/13hwh9u/official_vscode_server_with_termux_terminal_code/)]

Keeping It Running & Common Fixes

- **Stop Android from killing the server:** Run `termux-wake-lock` in Termux, and set Android **Settings -> Apps -> Termux -> Battery -> Unrestricted**.
- **Run in the background:** Launch detached with `nohup code-server > ~/code-server.log 2>&1 &` (stop later with `pkill code-server`), or run it inside a `tmux` session.
- **Keep it local by default:** Leave `code-server` bound to `127.0.0.1` on untrusted networks; if you need remote access from another device, use a VPN like WireGuard or OpenVPN instead of exposing port `8080` publicly.
- **Fix keyboard shortcuts and extension issues:** Set `"keyboard.dispatch": "keyCode"` in VS Code settings if hardware keyboard shortcuts act up. If an extension refuses to install on native Termux due to Android platform checks, install its `.vsix` file manually or switch to the `proot-distro` setup.
- **Avoid Git inside `/sdcard`:** Store repos inside Termux's home directory (`~`) rather than `/sdcard`, where Git operations commonly fail. [[1](https://github.com/Skynetfc/VS-CODE-IN-TERMUX), [2](https://www.reddit.com/r/termux/comments/13hwh9u/official_vscode_server_with_termux_terminal_code/), [3](https://coder.com/docs/code-server/termux)]

If you run into an error or want help tailoring the setup, tell me:

- Which **option** you chose (native `code-server` or `proot-distro` + `code tunnel`)
- Your **language/toolchain** (Python, Node.js, C/C++, Java, etc.)
- Any **error message** you're seeing