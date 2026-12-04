# simpliplay-uwp
UWP port of SimpliPlay to Xbox (and other UWP devices). This version does not properly support MPEG-DASH (HLS works though) as of now (or addons for that matter), and is mostly stale other than necessary updates that prevent the app from breaking or to add essential features (like LAN access).

[Get from Microsoft Store](https://apps.microsoft.com/detail/9PN7LMPJFRW1)

> [!WARNING]
> SimpliPlay is not actively supported on UWP. It is available on the Microsoft Store, but will probably not receive any more updates than needed for it to function.

> [!IMPORTANT]
> For ANYBODY building from source, the APPX may not load files in WebAssets due to an improperly generated resources.pri. If the PRI lacks WebAssets paths in it (use `strings` to check), then you need to regenerate it.
> Once regenerated, you can check using `strings` again. If it prints paths like: `WebAssets\index.html` (or `index.html` for `resources.scale-200.pri`), you should be in the clear.

## Use as a template
The port can be used as a template (the license is neat) for a basic WebView1 app.
If you don't have VS Studio with the UWP toolkit installed, you can just download a production APPX (the latest one to avoid any weird issues)
then rename its extension to a `.zip` and extract it.
From there in the "WebAssets" folder, put any web code you have in (HTML, CSS, etc).
Then you can compress the folder as a ZIP and rename it to `.appx`.
Everything you put in there though has to be compatible with the EdgeHTML web view.
Note that the Microsoft Partner Center doesn't work when I zipped it up and uploaded it without any signage even
if it's just for an upload before certification or something like that.
If you lack a Windows machine at all, you can use GitHub Actions or some other CI with MSBuild
(manually signing it (for me) caused it to randomly crash at launch on Xbox for some reason until I just used MSBuild's build command)
