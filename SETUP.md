# Asperanza homepage CMS

This setup starts with Edition 05, the five archive covers, and the six guest portraits from the supplied homepage.

## Install in GitHub

1. Commit the supplied homepage, `homepage.json`, and the `archive-covers` directory together in the GitHub Pages publishing folder. Use your existing homepage filename, usually `index.html`.
2. Put `.pages.yml` at the repository root. You can paste it into Pages CMS under **Configure** and save it. The supplied configuration assumes the site publishes from the repository root. If Pages publishes from `/docs`, change the form path to `docs/homepage.json` and the media input to `docs/editions`. Keep the media output as `/editions`.
3. Open **Homepage Editions and Guests** on the publishing branch. Save an edit and check the deployed homepage after GitHub Pages publishes the commit.

## Edit an edition

Expand **Edition 5** to see the existing details and its guests. Paste direct HTTPS ImageKit URLs into guest photo and carousel image fields. An existing carousel image can also use its bundled path.

Add an edition with a unique whole number. Use the **Current edition number** to choose which edition supplies the homepage overview, guest portraits and starting carousel slide. Clear that field to select the highest edition number automatically.

Enter a relative page path or an HTTPS page URL, or upload a finished HTML file with **Upload or select an edition HTML file**. Uploaded editions take priority over the page link field. Use the upload for finished HTML intended for public release. If the HTML uses separate assets, publish those at the paths it expects.

To hide a cover from the carousel, clear the cover field. To remove an entire edition from the homepage and archive, remove its entry. Removing an entry leaves its edition HTML file and hosted images where they were. All CMS edits are saved through the form's **Save** button.
