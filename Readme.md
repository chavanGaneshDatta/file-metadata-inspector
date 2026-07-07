# File Metadata Extractor

A simple web application that extracts and displays metadata from uploaded **Images** and **PDF** files. The application uses the **Browser File API** for general file information, **EXIF.js** for image EXIF metadata, and **PDF.js** to preview PDF documents and display page count.

---

## Features

* Upload Image files (JPG, JPEG, PNG, WebP, etc.)
* Upload PDF files
* Display general file metadata
* Display image preview
* Display PDF preview
* Extract image dimensions
* Extract EXIF metadata from supported images
* Display PDF page count
* Fully client-side (no backend required)
* Responsive user interface

---

## Metadata Displayed

### General File Information

* File Name
* File Size
* MIME Type
* Last Modified Date

### Image Metadata

* Width
* Height
* Preview

### EXIF Metadata (Images)

* Camera Make
* Camera Model
* Date Taken
* GPS Latitude
* GPS Longitude
* ISO
* Exposure Time
* F Number
* Flash Information
* Focal Length
* Orientation

> **Note:** EXIF metadata is available only if the uploaded image contains embedded EXIF information. Many edited, downloaded, or compressed images may not include EXIF data.

### PDF Information

* PDF Preview
* Number of Pages

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Browser File API
* FileReader API
* EXIF.js
* PDF.js

---

## Project Structure

```text
File-Metadata-Extractor/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

---

## Installation

1. Clone the repository.

```bash
git clone https://github.com/your-username/file-metadata-extractor.git
```

2. Open the project folder.

```bash
cd file-metadata-extractor
```

3. Open `index.html` in your preferred web browser.

No additional installation or server setup is required.

---

## Usage

1. Open the application.
2. Click the file upload button.
3. Select an Image or PDF file.
4. View the extracted metadata.
5. For images containing EXIF information, camera details will also be displayed automatically.

---

## Supported File Types

### Images

* JPG
* JPEG
* PNG
* WebP
* GIF
* BMP

### Documents

* PDF

---

## Libraries Used

### EXIF.js

Used to extract camera-related metadata such as:

* Camera Make
* Camera Model
* GPS Coordinates
* Date Taken
* ISO
* Exposure
* Orientation

### PDF.js

Used for:

* Rendering PDF preview
* Reading PDF page count

---

## Browser APIs Used

* File API
* FileReader API
* Image API
* Canvas API

---

## Deployment

The project can be deployed using:

* Vercel

---

## Learning Outcomes

This project demonstrates:

* Working with the Browser File API
* Reading local files without uploading them
* Extracting image metadata using EXIF.js
* Rendering PDFs using PDF.js
* Handling different file types in JavaScript
* Building responsive web applications

---

## Author

**Chavan Ganesh Datta**

B.E. Computer Science and Engineering

---

## License

This project is developed for educational purposes.
