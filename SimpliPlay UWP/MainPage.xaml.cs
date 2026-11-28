using System;
using Windows.UI.Core;
using Windows.UI.Xaml;
using Windows.UI.Xaml.Controls;

namespace SimpliPlay
{
    public sealed partial class MainPage : Page
    {
        private bool isExitDialogOpen = false;

        public MainPage()
        {
            this.InitializeComponent();
            MyWebView.NavigationFailed += MyWebView_NavigationFailed;
            SystemNavigationManager.GetForCurrentView().BackRequested += MainPage_BackRequested;
            LoadLocalHtml();
        }

        private void LoadLocalHtml()
        {
            // the paths used are in the root of the project
            // ms-appx-web:// uri is specific to webpages
            // whereas ms-appx:// is a general uri for it
            var uri = new Uri("https://simpliplay.anirudhsevugan.me/xbox-uwp");

            // go to html page
            MyWebView.Navigate(uri);
        }

        private async void MainPage_BackRequested(object sender, BackRequestedEventArgs e)
        {
            // let us handle it and override system
            e.Handled = true;

            if (isExitDialogOpen) return;
            isExitDialogOpen = true;

            try
            {
                var dialog = new ContentDialog
                {
                    Title = "Exit the app?",
                    Content = "Do you want to exit SimpliPlay?",
                    PrimaryButtonText = "Exit",
                    CloseButtonText = "Cancel",
                    DefaultButton = ContentDialogButton.Close
                };

                var result = await dialog.ShowAsync();
                if (result == ContentDialogResult.Primary)
                {
                    Application.Current.Exit();
                }
            }
            finally
            {
                isExitDialogOpen = false;
            }
        }

        private async void MyWebView_NavigationFailed(object sender, WebViewNavigationFailedEventArgs e)
        {
            ContentDialog dialog = new ContentDialog
            {
                Title = "Navigation Failed",
                Content = $"Failed to load content. Error: {e.WebErrorStatus}",
                CloseButtonText = "OK"
            };

            await dialog.ShowAsync();
        }
    }
}
