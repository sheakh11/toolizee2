# Toolizy - Professional Online Tools Platform

Toolizy is a comprehensive, static website featuring 80+ free online tools for developers, designers, and content creators. This project has been migrated from a Blogger template to a standalone static site optimized for GitHub Pages.

## Features

- **80+ Professional Tools**: Text tools, image editors, converters, calculators, and more.
- **Bilingual Support**: Fully localized for English (LTR) and Arabic (RTL).
- **Dark/Light Mode**: Built-in theme switcher.
- **SEO Optimized**: Unique content for each tool page.
- **Responsive Design**: Mobile-friendly interface.
- **Static Generation**: Fast loading speeds and easy hosting.
- **Blog Section**: Integrated blog for updates and guides.

## Project Structure

- `index.html`: Homepage.
- `blog.html`: Blog listing page.
- `tools/`: Generated static pages for each tool.
- `js/`:
  - `script.js`: Core application logic.
  - `tools-data.js`: Central data source for tools and translations.
  - `tool-implementations.js`: Specific logic for each tool.
- `css/`: Stylesheets.
- `build.js`: Node.js script to generate static pages.
- `templates/`: HTML templates for the build process.

## How to Build

To regenerate the static tool pages (e.g., after updating `tools-data.js` or templates):

1.  Ensure you have Node.js installed.
2.  Run the build script:
    ```bash
    node build.js
    ```
3.  The generated pages will be updated in the `tools/` directory.

## Deployment to GitHub Pages

1.  Upload all files to your GitHub repository.
2.  Go to **Settings** > **Pages**.
3.  Under **Source**, select `main` branch (or `master`) and `/` (root) folder.
4.  Click **Save**.
5.  Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Customization

- **Adding Tools**: Add new tool definitions to `js/tools-data.js` and their implementation logic to `js/tool-implementations.js`. Then run `node build.js`.
- **Editing Content**: Update translations in `js/tools-data.js` or templates in `templates/`.
- **Styling**: Modify `css/style.css`.

## Credits

Created by **Dr.adam**.
Based on the Toolizy Blogger Template.
