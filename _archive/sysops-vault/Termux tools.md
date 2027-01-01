### Termux:Widget

Launch Termux commands from the homescreen

Add-on app which adds shortcuts to [com.termux](https://f-droid.org/en/packages/com.termux/) scripts and commands on the  
home screen. Scripts should be placed in the $HOME/.shortcuts/ folder to allow  
quick access to frequently used commands without typing.

---
Termux:Boot
Add-on for Termux allowing programs to be run at boot
This plugin for com.termux allows programs to be run at boot.

Instructions:

* Start the Termux:Boot app once by clicking on its launcher icon.
* This allow the app to be run at boot.
* Create the ~/.termux/boot/ directory.
* Put scripts you want to execute inside the ~/.termux/boot/ directory.
* If there are multiple files, they will be executed in a sorted order.

Note that you may want to run termux-wake-lock as first thing want to ensure
that the device is prevented from sleeping.

Example: To start an sshd server and prevent the device from sleeping at boot,
create the a file ~/.termux/boot/start-sshd containing the line:

termux-wake-lock && sshd

---

### Termux:Tasker

Tasker plug-in to run Termux scripts from Tasker

This plugin for [com.termux](https://f-droid.org/en/packages/com.termux/) provides a way to run Termux scripts from Tasker.  

  
2. Create a new Tasker Action.
  
3. In the resulting Select Action Category dialog, select Plugin.
  
4. In the resulting Termux:Task dialog, select Termux:Task.
  
5. Edit the configuration to specify the executable in ~/.termux/tasker/ to execute, and if it should be executed in the background (the default) or in a new terminal session.
---
### Termux:GUI

A plugin for Termux to use the Android GUI from terminal applications.

New in version 0.1.6
Implemented all Protobuf methods  
Added features for the Protobuf protocol:  
- setting an Activity to fullscreen  
- intercepting volume buttons  
- hardware-accelerated rendering with SurfaceViews  
- setting the secure flag for an Activity, disabling screenshots and blanking it out in the app switcher  
WebView fixes  
Changed the app icon a bit  
Added more demo videos  
Implemented a Bash library  
Implemented a C library (tutorial not yet fully finished)
With this plugin you can make GUI applications in [Termux](https://f-droid.org/en/packages/com.termux/) without using VNC or a X11 server.  
This plugin uses the native Android GUI components to display everything.  
That means it seamlessly integrates into the Android experience, but standard applications written for X11 don't work.  
Also it requires a minimum of knowledge of how the Android GUI works.  
See [the README](https://github.com/termux/termux-gui/blob/main/README.md) for a crash course.  
  
Features:  
* Display content in a task with its own back stack  
* Display custom dialogs  
* If you want you can also display on the lockscreen  
* Create your own homescreen widgets  * Use [picture-in-picture mode](https://developer.android.com/guide/topics/ui/picture-in-picture)  
* Get events from the UI and change the content on-the-fly  
* Draw to a buffer on the screen directly  
  
  
Using the plugin:  
  
[There are also prepackaged programs you can use.](https://github.com/tareksander/termux-gui-package)  
  
There are currently [Python bindings](https://github.com/tareksander/termux-gui-python-bindings), [C bindings](https://github.com/tareksander/termux-gui-c-bindings) and a [Bash library](https://github.com/tareksander/termux-gui-bash), and the [protocol](https://github.com/termux/termux-gui/blob/main/Protocol.md) used is fully documented.  
Implementing the protocol only requires the ability to use unix sockets, JSON handling and reading and writing 4 byte big endian integers.  
The python bindings should provide further clarification in case the protocol didn't specify something.  
The python bindings also have a tutorial
---

The Termux:Boot add-on provides functionality to run programs under Termux when the device boots up.

## Usage

- Start the Termux:Boot app once to allow the system to start the app at boot time.
- Create the ~/.termux/boot/ directory.
- Put scripts you want to execute inside the ~/.termux/boot/ directory.
- If there are multiple files, they will be executed in a sorted order.
- Note that you may want to run termux-wake-lock as first thing if you want to ensure that the device is prevented from sleeping.

## Example

To start an sshd server and prevent the device from sleeping at boot, create a file at ~/.termux/boot/start-sshd containing the three lines

    #!/data/data/com.termux/files/usr/bin/sh
    termux-wake-lock
    sshd
    ---

---
The Termux:Widget app does not require a launcher activity/icon to function. You can optionally disable the launcher activity if you want and enable it again from the main activity if required.

The launcher activity is an alias for the current main activity of the app which can still be opened after disabling the launcher activity. The main activity can be opened from  Termux app settings  ->  Termux:Widget  ->  Open App  if the option has been implemented in your installed Termux app version. Otherwise, running the  am start com.termux.widget/com.termux.widget.activities.TermuxWidgetMainActivity  command in the Termux app should open it.

Note that on some devices the widgets created on launcher home may not function properly if the launcher activity is disabled and if the widgets have reverted to their default view and show the Open Termux:Widget app to refresh widget message, then opening the launcher/main activity will be necessary to refresh the widgets. Additionally, if the launcher activity has been disabled and the widget is in the default view, then clicking the widget title may crash your launcher.

Dynamic shortcuts will normally show when long holding the Termux:Widget app launcher icon and in launcher searches results. To create dynamic shortcuts, put desired scripts/binaries in  ~/.termux/widget/dynamic_shortcuts  with the Termux app and then click the create shortcuts button.
