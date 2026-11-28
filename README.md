# simpliplay-xbox
UWP port of SimpliPlay to Xbox. This version does not properly support MPEG-DASH as of now (or addons for that matter), and is mostly stale other than necessary updates that prevent the app from breaking or to add essential features (like LAN access).

[Get from Microsoft Store (Xbox only)](https://apps.microsoft.com/detail/9PN7LMPJFRW1)

> [!WARNING]
> SimpliPlay is not actively supported on Xbox. It is available on the Microsoft Store, but will probably not receive any more updates than needed for it to function (for example 1.0.9.0 which has a metadata fix for VCLibs so the app doesn't hang and fail to install) Source will be updated accordingly
> I found a source build in archives, and used that for submission. And it worked.

## Use as a template
The port can be used as a template (the license is neat) for a basic WebView1 app.
If you don't have VS Studio with the UWP toolkit installed, you can just download a production APPX (the latest one to avoid any weird issues)
then rename its extension to a `.zip` and extract it.
From there in the "WebAssets" folder, put any web code you have in (HTML, CSS, etc).
Then you can compress the folder as a ZIP and rename it to `.appx`.
Note that the Microsoft Partner Center doesn't work when I zipped it up and uploaded it without any signage even
if it's just for an upload before certification or something like that.
If you lack a Windows machine at all, you can use GitHub Actions or some other CI
to take your APPX and sign it and spit out the new version. Even if your signer says "Unknown Error"
still try uploading it (it worked for me). But for tools like Electron Builder for Windows APPXs, they
actually build the APPX properly so you don't have to sign it (phew!)
