# DriveExtract

A lightweight script to extract and assemble view-only or protected Google Drive PDF previews into a downloadable PDF directly from the browser console.

## How It Works

Google Drive displays preview pages of view-only documents as rendered `blob:` images. This script captures those loaded images, renders them onto a canvas, scales and centers them to standard pages (with automatic portrait/landscape orientation), and exports them into a single PDF using [jsPDF](https://github.com/parallax/jsPDF).

## Usage

1. Open the document in Google Drive preview mode.
2. Scroll through all pages from top to bottom so each page image loads into the view. Make sure to zoom in the PDF file for better outcome.
3. Open Developer Tools (`F12` or `Ctrl + Shift + I` / `Cmd + Option + I`).
4. Go to the **Console** tab.
5. Copy the contents of `code.js`, paste it into the console, and press **Enter**.
6. Your PDF will be generated and saved automatically as `Downloaded_pdf.pdf`.

## Configuration

You can adjust export options at the top of `code.js`:

```javascript
const config = {
    orientation: 'p',      // Default page orientation ('p' or 'l')
    unit: 'mm',            // Measurement unit ('mm', 'pt', 'in')
    format: 'a4',          // Page format ('a4', 'letter', etc.)
    autoOrientation: true, // Match page orientation per image
    filename: 'Downloaded_pdf.pdf'
};
```

## Credits & Acknowledgments

- Inspired by and based on work from [dpaluy's Gist](https://gist.github.com/dpaluy).
- Developed with help and inspiration from Gemini AI.
