let trustedURL;
if (window.trustedTypes && trustedTypes.createPolicy) {
    const policy = trustedTypes.createPolicy('myPolicy', {
        createScriptURL: (input) => input
    });
    trustedURL = policy.createScriptURL('https://cdnjs.cloudflare.com/ajax/libs/jspdf/1.5.3/jspdf.debug.js');
} else {
    trustedURL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/1.5.3/jspdf.debug.js';
}

const config = {
    orientation: 'p',      // fallback 'p' or 'l'
    unit: 'mm',            // 'mm', 'pt', 'in', etc.
    format: 'a4',          // 'a4', 'legal', 'letter', or [width, height]
    autoOrientation: true, // true to match each image, false to use config.orientation
    filename: 'Downloaded_pdf.pdf'
};

let jspdf = document.createElement("script");
jspdf.onload = function () {
    const elements = document.getElementsByTagName("img");
    let pdf = null;

    for (const img of elements) {
        if (!/^blob:/.test(img.src)) {
            continue;
        }

        if (!img.naturalWidth || !img.naturalHeight) {
            console.warn("Skipping unrendered or empty image:", img);
            continue;
        }

        console.log("Adding image:", img);

        const can = document.createElement('canvas');
        const con = can.getContext("2d");
        can.width = img.naturalWidth;
        can.height = img.naturalHeight;
        con.drawImage(img, 0, 0, can.width, can.height);
        const imgData = can.toDataURL("image/png");

        const pageOrientation = config.autoOrientation
            ? (img.naturalWidth > img.naturalHeight ? 'l' : 'p')
            : config.orientation;

        if (!pdf) {
            pdf = new jsPDF(pageOrientation, config.unit, config.format);
        } else {
            pdf.addPage(config.format, pageOrientation);
        }

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const imgRatio = img.naturalWidth / img.naturalHeight;
        const pageRatio = pageWidth / pageHeight;

        let drawWidth;
        let drawHeight;

        if (imgRatio > pageRatio) {
            drawWidth = pageWidth;
            drawHeight = pageWidth / imgRatio;
        } else {
            drawHeight = pageHeight;
            drawWidth = pageHeight * imgRatio;
        }

        const x = (pageWidth - drawWidth) / 2;
        const y = (pageHeight - drawHeight) / 2;

        pdf.addImage(imgData, 'PNG', x, y, drawWidth, drawHeight);
    }

    if (!pdf) {
        console.warn("No valid blob images found to export.");
        return;
    }
    pdf.save(config.filename);
};

jspdf.src = trustedURL;
document.body.appendChild(jspdf);