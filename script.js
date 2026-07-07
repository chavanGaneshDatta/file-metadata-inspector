const fileInput = document.getElementById("fileInput");

const imagePreview = document.getElementById("imagePreview");
const pdfCanvas = document.getElementById("pdfCanvas");

const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");
const mimeType = document.getElementById("mimeType");
const lastModified = document.getElementById("lastModified");
const dimensions = document.getElementById("dimensions");
const pdfPages = document.getElementById("pdfPages");

const cameraMake = document.getElementById("cameraMake");
const cameraModel = document.getElementById("cameraModel");
const dateTaken = document.getElementById("dateTaken");
const gpsLat = document.getElementById("gpsLat");
const gpsLong = document.getElementById("gpsLong");
const iso = document.getElementById("iso");
const exposure = document.getElementById("exposure");
const fNumber = document.getElementById("fNumber");
const flash = document.getElementById("flash");
const focalLength = document.getElementById("focalLength");
const orientation = document.getElementById("orientation");

pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

fileInput.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if (!file) return;

    clearPreview();
    clearExif();

    fileName.textContent = file.name;
    fileSize.textContent = formatBytes(file.size);
    mimeType.textContent = file.type;
    lastModified.textContent = new Date(file.lastModified).toLocaleString();

    if (file.type.startsWith("image")) {

        handleImage(file);

    } else if (file.type === "application/pdf") {

        handlePDF(file);

    } else {

        alert("Unsupported file type.");

    }

});

function handleImage(file) {

    const reader = new FileReader();

    reader.onload = function (e) {

        imagePreview.src = e.target.result;
        imagePreview.hidden = false;

        imagePreview.onload = function () {

            dimensions.textContent =
                `${imagePreview.naturalWidth} × ${imagePreview.naturalHeight}`;

            EXIF.getData(imagePreview, function () {

                console.log(EXIF.getAllTags(this));

                cameraMake.textContent =
                    EXIF.getTag(this, "Make") || "Not Available";

                cameraModel.textContent =
                    EXIF.getTag(this, "Model") || "Not Available";

                dateTaken.textContent =
                    EXIF.getTag(this, "DateTimeOriginal") || "Not Available";

                orientation.textContent =
                    EXIF.getTag(this, "Orientation") || "Not Available";

                iso.textContent =
                    EXIF.getTag(this, "ISOSpeedRatings") || "Not Available";

                exposure.textContent =
                    EXIF.getTag(this, "ExposureTime") || "Not Available";

                fNumber.textContent =
                    EXIF.getTag(this, "FNumber") || "Not Available";

                flash.textContent =
                    EXIF.getTag(this, "Flash") || "Not Available";

                focalLength.textContent =
                    EXIF.getTag(this, "FocalLength") || "Not Available";

                const lat = EXIF.getTag(this, "GPSLatitude");
                const lon = EXIF.getTag(this, "GPSLongitude");

                gpsLat.textContent = lat ? lat.join(", ") : "Not Available";
                gpsLong.textContent = lon ? lon.join(", ") : "Not Available";

            });

        };

    };

    reader.readAsDataURL(file);
console.log(EXIF.getAllTags(this));
}

async function handlePDF(file) {

    dimensions.textContent = "-";

    const arrayBuffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
        data: arrayBuffer
    }).promise;

    pdfPages.textContent = pdf.numPages;

    const page = await pdf.getPage(1);

    const viewport = page.getViewport({
        scale: 1.5
    });

    pdfCanvas.hidden = false;

    const context = pdfCanvas.getContext("2d");

    pdfCanvas.width = viewport.width;
    pdfCanvas.height = viewport.height;

    await page.render({
        canvasContext: context,
        viewport: viewport
    }).promise;

}

function clearPreview() {

    imagePreview.hidden = true;
    pdfCanvas.hidden = true;

    imagePreview.src = "";

    dimensions.textContent = "-";
    pdfPages.textContent = "-";

}

function clearExif() {

    cameraMake.textContent = "-";
    cameraModel.textContent = "-";
    dateTaken.textContent = "-";
    gpsLat.textContent = "-";
    gpsLong.textContent = "-";
    iso.textContent = "-";
    exposure.textContent = "-";
    fNumber.textContent = "-";
    flash.textContent = "-";
    focalLength.textContent = "-";
    orientation.textContent = "-";

}

function formatBytes(bytes) {

    if (bytes === 0) return "0 Bytes";

    const k = 1024;

    const sizes = [
        "Bytes",
        "KB",
        "MB",
        "GB"
    ];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return (
        parseFloat((bytes / Math.pow(k, i)).toFixed(2)) +
        " " +
        sizes[i]
    );

}