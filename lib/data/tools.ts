import { CNIC_FAQ_ITEMS, IMAGE_FAQ_ITEMS } from './initialData';
import type { ToolCategory, ToolEntry } from '../types';

export const TOOL_CATEGORY_LABELS: Record<ToolCategory, string> = {
  photos: 'Photos',
  pdf: 'PDF',
  print: 'Print sheets'
};

export const TOOL_CATEGORY_ORDER: ToolCategory[] = ['photos', 'pdf', 'print'];

export const TOOLS: ToolEntry[] = [
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortName: 'Image',
    category: 'photos',
    icon: 'image',
    description:
      'Compress JPG, PNG and WebP images to a target size, convert formats and remove EXIF data in your browser.',
    metaTitle: 'Image Compressor to 20KB, 50KB or 100KB',
    metaDescription:
      'Compress JPG, PNG or WebP images to 20KB, 50KB, 100KB or a custom size. Convert to WebP and remove EXIF location data in your browser.',
    h1: 'Compress an image to 20KB, 50KB or 100KB',
    intro:
      'Choose a target size, add one or more images, and download the compressed files. Processing happens in your browser; the tool does not upload your images.',
    howToSteps: [
      {
        title: 'Choose the output format and target size',
        body: 'Pick JPG, WebP or PNG and enter the maximum file size in KB.'
      },
      {
        title: 'Add your images',
        body: 'Use the file picker or drag images onto the upload area. JPG, PNG, WebP and AVIF input are accepted when your browser can decode them.'
      },
      {
        title: 'Compress the images',
        body: 'The tool processes the files one at a time in your browser and lowers quality or resolution until the output fits the target.'
      },
      {
        title: 'Check and download',
        body: 'Compare the original and compressed versions, then download each result.'
      }
    ],
    faq: IMAGE_FAQ_ITEMS,
    relatedIds: ['photo-signature-resizer', 'jpg-to-pdf', 'cnic-photocopy', 'gps-photo-stamp'],
    keywords: ['compress image', 'compress jpg', '20kb', '50kb', '100kb', 'png to webp'],
    features: ['JPG, PNG and WebP', 'Target size in KB', 'Runs in your browser'],
    actionLabel: 'Open image compressor',
    kind: 'tool',
    version: '3.0.0',
    status: 'live'
  },
  {
    id: 'gps-photo-stamp',
    slug: 'gps-photo-stamp',
    name: 'GPS Photo Stamp',
    shortName: 'GPS stamp',
    category: 'photos',
    icon: 'pin',
    description: 'Stamp a photo with a place, coordinates, date and your own logo.',
    metaTitle: 'GPS Photo Stamp Online – Add Location, Date and Logo',
    metaDescription: 'Add a visible address, latitude, longitude, date, time or logo to a photo. Enter details manually, preview the stamp and save a JPG in your browser.',
    h1: 'Add a GPS stamp to a photo',
    intro: 'Enter the location yourself, style the stamp and save a JPG. The details appear on the photo and are visible to anyone you share it with.',
    howToSteps: [
      { title: 'Choose a photo', body: 'Open a JPG, PNG or WebP, or use your phone camera if available.' },
      { title: 'Enter the details', body: 'Type a place or address. For coordinates, use decimal degrees with a minus sign for south or west. Dates and times are optional.' },
      { title: 'Style and save', body: 'Choose a layout, adjust the text and background, and optionally add a logo. Review the preview before downloading.' }
    ],
    faq: [
      { question: 'Does the stamp prove where a photo was taken?', answer: 'No. You enter the details manually. The stamp cannot verify a location or capture time.' },
      { question: 'Does this change GPS metadata?', answer: 'The stamp is drawn into the picture. The new JPG does not copy original EXIF tags or write GPS metadata. The original file stays unchanged.' },
      { question: 'What are the limits?', answer: 'Use one photo up to 15 MiB and a logo up to 2 MiB. Larger photos are scaled to fit 4096 pixels on each side. Transparent areas of the photo become white.' }
    ],
    relatedIds: ['crop-rotate-image', 'image-compressor', 'jpg-to-pdf'],
    keywords: ['GPS photo stamp', 'location watermark', 'add date to photo', 'coordinates', 'logo'],
    features: ['Manual location', 'Custom logo', 'JPG download'],
    actionLabel: 'Open GPS photo stamp',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'crop-rotate-image',
    slug: 'crop-rotate-image',
    name: 'Crop & Rotate Image',
    shortName: 'Crop',
    category: 'photos',
    icon: 'crop',
    description: 'Crop an image with sliders, rotate it in 90-degree steps and download JPG, PNG or WebP.',
    metaTitle: 'Crop and Rotate an Image Online in Your Browser',
    metaDescription:
      'Crop an image with simple sliders, rotate it in 90-degree steps, and download JPG, PNG or WebP. Everything runs in your browser.',
    h1: 'Crop and rotate an image',
    intro:
      'Trim the edges with four crop sliders, turn the image in 90-degree steps, and download the result. The image is read and encoded in your browser.',
    howToSteps: [
      {
        title: 'Add an image',
        body: 'Choose a JPG, PNG, WebP or AVIF image. HEIC is not supported by most browsers.'
      },
      {
        title: 'Crop the edges',
        body: 'Use the left, right, top and bottom sliders to remove unwanted edges. Reset crop starts again.'
      },
      {
        title: 'Rotate if needed',
        body: 'Use Rotate 90° to turn the image. The preview and output dimensions update.'
      },
      {
        title: 'Choose the format and download',
        body: 'Pick JPG, PNG or WebP, set the quality for JPG/WebP, then download the new file.'
      }
    ],
    faq: [
      {
        question: 'How do I crop an image without dragging?',
        answer:
          'Use the four crop sliders. Each one removes a percentage from that edge, and the preview updates before you download.'
      },
      {
        question: 'Can I rotate the image by any angle?',
        answer:
          'This version rotates in 90-degree steps: 90, 180 and 270 degrees. It does not offer free-angle straightening.'
      },
      {
        question: 'Does cropping keep the original file?',
        answer:
          'Yes. The downloaded file is a new image; the original on your device is not changed. Keep the original if you may need the full frame later.'
      },
      {
        question: 'Which output formats are supported?',
        answer:
          'JPG, PNG and WebP. JPG turns transparent areas white. PNG and WebP can keep transparency. PNG ignores the quality slider.'
      },
      {
        question: 'Is my image uploaded?',
        answer:
          'No. The image is read, cropped, rotated and encoded in your browser. The site loads analytics, but your image is not sent to a server.'
      }
    ],
    relatedIds: ['image-converter', 'photo-signature-resizer'],
    keywords: ['crop image', 'rotate image', 'crop and rotate', 'trim image'],
    features: ['Crop with sliders', '90° rotation', 'JPG, PNG or WebP'],
    actionLabel: 'Open crop and rotate',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'photo-signature-resizer',
    slug: 'photo-signature-resizer',
    name: 'Photo & Signature Resizer',
    shortName: 'Resizer',
    category: 'photos',
    icon: 'crop',
    description:
      'Resize a photo or signature to exact pixels or millimetres, set a maximum KB and download JPG, PNG or WebP.',
    metaTitle: 'Photo and Signature Resizer — Exact Pixels and KB',
    metaDescription:
      'Resize a photo or signature to an exact pixel size or mm at 300 DPI, set a maximum and minimum KB, crop, and download in JPG, PNG or WebP.',
    h1: 'Resize a photo or signature to exact pixels and KB',
    intro:
      'Enter the size and a KB limit, then crop the preview. Processing runs in your browser; the image is not uploaded.',
    howToSteps: [
      {
        title: 'Add a photo or signature',
        body: 'Use a JPG, PNG, WebP or AVIF image. A signature works best on a plain white background.'
      },
      {
        title: 'Choose the size',
        body: 'Pick a preset or enter custom pixels, millimetres, centimetres or inches at your chosen DPI.'
      },
      {
        title: 'Set the KB limit and crop',
        body: 'Enter a maximum KB, optionally a minimum, choose the fit mode and drag the preview to position the crop.'
      },
      {
        title: 'Check and download',
        body: 'Confirm the pixel size and KB result, then download the JPG, PNG or WebP file.'
      }
    ],
    faq: [
      {
        question: 'How do I resize a photo to 300x400 pixels?',
        answer:
          'Choose the Photo 300 x 400 px preset, add your image, then download the result. For another size, choose Custom size and enter the width and height in pixels.'
      },
      {
        question: 'Can I set a 20KB or 50KB file size limit?',
        answer:
          'Yes. Enter 20 or 50 as the maximum KB. The tool lowers JPEG or WebP quality until the file fits, but it keeps the pixel size you asked for. If the target is impossible at that size, it shows the smallest result and says so.'
      },
      {
        question: 'Does the tool write DPI into the file?',
        answer:
          'No. The exported file keeps the pixel dimensions but does not store DPI metadata. Upload forms usually check pixels and file size; printing at a physical size depends on your print app.'
      },
      {
        question: 'Can I resize a signature?',
        answer:
          'Yes. Use the Signature 200 x 230 px preset or a custom size. Use a signature photo with a plain white background; the tool does not remove backgrounds.'
      },
      {
        question: 'Does resizing remove EXIF metadata?',
        answer:
          'Yes. The image is re-encoded through the Canvas API, which drops EXIF data such as GPS location and camera details.'
      },
      {
        question: 'Is my photo uploaded?',
        answer:
          'No. The image is read, cropped and encoded in your browser. The site loads analytics, but your image is not sent to a server.'
      }
    ],
    relatedIds: ['image-compressor', 'jpg-to-pdf', 'cnic-photocopy', 'passport-photo-maker'],
    keywords: ['photo resizer', 'signature resizer', 'resize photo to 20kb', '300x400 photo', 'passport photo size'],
    features: ['Exact pixels or mm', 'Maximum and minimum KB', 'Fill, fit or stretch'],
    actionLabel: 'Open photo resizer',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'image-converter',
    slug: 'image-converter',
    name: 'Image Converter',
    shortName: 'Convert',
    category: 'photos',
    icon: 'files',
    description: 'Convert one image between JPG, PNG and WebP with a quality control and a live result preview.',
    metaTitle: 'Image Converter — JPG, PNG and WebP in Your Browser',
    metaDescription:
      'Convert an image between JPG, PNG and WebP in your browser. Choose the format and quality, preview the result and download without uploading.',
    h1: 'Convert an image to JPG, PNG or WebP',
    intro:
      'Add one image, choose the output format and quality, then download the converted file. The image is decoded and encoded in your browser and is not uploaded.',
    howToSteps: [
      {
        title: 'Add an image',
        body: 'Choose a JPG, PNG, WebP or AVIF image. HEIC is not supported by most browsers.'
      },
      {
        title: 'Choose the output',
        body: 'Pick JPG for compatibility, PNG for lossless output, or WebP for a smaller web file.'
      },
      {
        title: 'Adjust quality',
        body: 'JPG and WebP have a quality slider. PNG ignores it because PNG is lossless.'
      },
      {
        title: 'Check and download',
        body: 'Compare the size and preview, then download the converted file.'
      }
    ],
    faq: [
      {
        question: 'Can I convert PNG to JPG?',
        answer:
          'Yes. Choose JPG as the output. Transparent areas become white because JPG has no transparency support.'
      },
      {
        question: 'Can I convert JPG to PNG or WebP?',
        answer:
          'Yes. Choose PNG for a lossless file or WebP for a smaller web image. The browser re-encodes the pixels; it cannot restore detail that was already lost.'
      },
      {
        question: 'Does the quality slider work for PNG?',
        answer:
          'No. PNG is lossless and ignores the quality slider. Use JPG or WebP when you need to trade quality for a smaller file.'
      },
      {
        question: 'Does converting remove EXIF data?',
        answer:
          'Yes. The image is re-encoded through the Canvas API, which drops EXIF metadata such as GPS location and camera details.'
      },
      {
        question: 'Is my image uploaded?',
        answer:
          'No. The image is decoded and encoded in your browser. The site loads analytics, but your image is not sent to a server.'
      }
    ],
    relatedIds: ['image-compressor', 'photo-signature-resizer', 'crop-rotate-image'],
    keywords: ['image converter', 'png to jpg', 'jpg to png', 'webp converter'],
    features: ['JPG, PNG and WebP', 'Quality control', 'Runs in your browser'],
    actionLabel: 'Open image converter',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    name: 'Image to PDF',
    shortName: 'Image PDF',
    category: 'pdf',
    icon: 'file-text',
    description: 'Combine JPG, PNG and WebP images into one PDF with page size, orientation, margin and quality controls.',
    metaTitle: 'JPG to PDF — Convert Images to PDF in Your Browser',
    metaDescription:
      'Combine JPG, PNG and WebP images into one PDF in your browser. Reorder, rotate, choose page size and margins, then download without uploading.',
    h1: 'Convert images to PDF in your browser',
    intro:
      'Add JPG, PNG or WebP images, set the page size and quality, then download one PDF. The images are read and combined in your browser and are not uploaded.',
    howToSteps: [
      {
        title: 'Add the images',
        body: 'Choose several JPG, PNG, WebP or AVIF images. Each one becomes a page in the PDF.'
      },
      {
        title: 'Order and rotate',
        body: 'Drag rows on a computer or use the up and down buttons on a phone. Rotate any image that is sideways.'
      },
      {
        title: 'Choose the page setup',
        body: 'Pick A4, Letter, Legal or fit to image, then set auto/portrait/landscape orientation and the margin.'
      },
      {
        title: 'Create and download',
        body: 'Select High quality or Small, create the PDF, check the page count and download the file.'
      }
    ],
    faq: [
      {
        question: 'How do I convert JPG to PDF?',
        answer:
          'Add one or more images, choose the page size and quality, select Create PDF, then download the file. The images stay in your browser during the conversion.'
      },
      {
        question: 'Can I combine several images into one PDF?',
        answer:
          'Yes. Add the images, reorder them with drag or the up/down buttons, and create the PDF. Each image becomes one page in the order shown.'
      },
      {
        question: 'What page sizes are supported?',
        answer:
          'A4, Letter, Legal and fit to image. You can force portrait or landscape, or let each page follow its image orientation. Margins can be none, small or normal.'
      },
      {
        question: 'Are my images uploaded to a server?',
        answer:
          'No. The PDF is assembled in your browser with a bundled PDF library. The site loads analytics, but your images are not sent to a server.'
      },
      {
        question: 'Can I convert a HEIC photo to PDF?',
        answer:
          'Not reliably. Most browsers cannot decode HEIC. Convert the photo to JPG or PNG first, then add it here.'
      },
      {
        question: 'Will the PDF have searchable text?',
        answer:
          'No. This tool places images on PDF pages. It does not run OCR, so text inside a photo or scan is not searchable or selectable.'
      }
    ],
    relatedIds: ['image-compressor', 'photo-signature-resizer', 'merge-pdf', 'photo-to-scanned-pdf'],
    keywords: ['jpg to pdf', 'png to pdf', 'images to pdf', 'convert image to pdf'],
    features: ['JPG, PNG and WebP', 'A4, Letter, Legal or fit', 'Reorder and rotate'],
    actionLabel: 'Open image to PDF',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    name: 'Merge PDF',
    shortName: 'Merge',
    category: 'pdf',
    icon: 'layers',
    description: 'Join several PDFs into one file in the order you choose, with page counts shown for each file.',
    metaTitle: 'Merge PDF Files Online in Your Browser',
    metaDescription:
      'Combine several PDFs into one file in your browser. Reorder the files, see page counts, and download the merged PDF without uploading.',
    h1: 'Merge PDF files in your browser',
    intro:
      'Add two or more PDFs, put them in the order you want, and download one combined file. The PDFs are read and merged on your device.',
    howToSteps: [
      {
        title: 'Add the PDFs',
        body: 'Choose two or more PDF files. Each file shows its page count and size before merging.'
      },
      {
        title: 'Set the order',
        body: 'Use the up and down buttons to arrange the files. Pages are appended in this list order.'
      },
      {
        title: 'Merge the files',
        body: 'Select Merge and watch the progress. Protected PDFs are skipped with a message.'
      },
      {
        title: 'Download the result',
        body: 'Check the merged page count and download the PDF. Open it in a viewer before sending it on.'
      }
    ],
    faq: [
      {
        question: 'How do I merge PDF files?',
        answer:
          'Add the PDFs, reorder them with the up and down buttons, select Merge, then download the result. The files stay in your browser during the merge.'
      },
      {
        question: 'Can I change the page order?',
        answer:
          'You can change the order of the files, and their pages are added in that order. This version does not reorder pages inside a single PDF; merge and split tools would be needed for that.'
      },
      {
        question: 'What happens to password-protected PDFs?',
        answer:
          'They are skipped with a message. The tool does not try to guess or remove passwords. Use an unprotected copy or remove the password in the app that created it.'
      },
      {
        question: 'Are my PDFs uploaded?',
        answer:
          'No. The PDFs are read and merged in your browser with a bundled PDF library. The site loads analytics, but your files are not sent to a server.'
      },
      {
        question: 'Is there a page or file size limit?',
        answer:
          'There is no fixed limit, but very large PDFs or many files can be slow and use a lot of memory on a phone. The tool processes one file at a time and shows progress.'
      }
    ],
    relatedIds: ['jpg-to-pdf', 'split-pdf', 'image-compressor'],
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'pdf merger'],
    features: ['Join PDFs in order', 'Page count per file', 'Runs in your browser'],
    actionLabel: 'Open merge PDF',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    name: 'Split PDF',
    shortName: 'Split',
    category: 'pdf',
    icon: 'scissors',
    description: 'Extract selected pages or split a PDF every N pages into separate files.',
    metaTitle: 'Split PDF Files Online in Your Browser',
    metaDescription:
      'Extract pages or split a PDF every N pages in your browser. Enter ranges like 1-3, 5, then download the new files without uploading.',
    h1: 'Split a PDF in your browser',
    intro:
      'Add one PDF, select the pages you need or split every N pages, then download the new files. The PDF is read and split on your device.',
    howToSteps: [
      {
        title: 'Add one PDF',
        body: 'Choose a PDF and check its page count. Password-protected files are skipped.'
      },
      {
        title: 'Pick a mode',
        body: 'Extract pages into one PDF, or split the whole file every N pages into separate files.'
      },
      {
        title: 'Enter pages or a chunk size',
        body: 'For extraction, use ranges like 1-3, 5. For chunks, enter how many pages each new file should contain.'
      },
      {
        title: 'Download the files',
        body: 'Check each page count, then download the new PDFs one at a time.'
      }
    ],
    faq: [
      {
        question: 'How do I extract pages from a PDF?',
        answer:
          'Add the PDF, keep Extract pages selected, enter the pages or ranges, then select Extract selected pages. The selected pages are written to one new PDF.'
      },
      {
        question: 'What page range syntax is supported?',
        answer:
          'Use single pages and ranges separated by commas, such as 1-3, 5, 8-10. Spaces are allowed. Reversed or out-of-range entries are rejected, and duplicates are removed.'
      },
      {
        question: 'Can I split a PDF every N pages?',
        answer:
          'Yes. Choose Split every N pages and enter the chunk size. A 10-page PDF split every 3 pages produces files with 3, 3, 3 and 1 pages. Each file downloads separately.'
      },
      {
        question: 'Does this create a ZIP file?',
        answer:
          'No. This version downloads each output PDF individually. There is no ZIP bundle.'
      },
      {
        question: 'What happens to a protected PDF?',
        answer:
          'It is skipped with a message. The tool does not remove or guess PDF passwords. Create an unprotected copy first.'
      },
      {
        question: 'Is my PDF uploaded?',
        answer:
          'No. The file is read and split in your browser. The site loads analytics, but your PDF is not sent to a server.'
      }
    ],
    relatedIds: ['merge-pdf', 'jpg-to-pdf', 'pdf-to-jpg'],
    keywords: ['split pdf', 'extract pdf pages', 'pdf splitter', 'split pdf every n pages'],
    features: ['Extract page ranges', 'Split every N pages', 'Runs in your browser'],
    actionLabel: 'Open split PDF',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'photo-to-scanned-pdf',
    slug: 'photo-to-scanned-pdf',
    name: 'Document Scan Cleanup',
    shortName: 'Scan',
    category: 'pdf',
    icon: 'scan',
    description: 'Crop, rotate and filter photos of documents, then export one multi-page A4 PDF.',
    metaTitle: 'Photo to Scanned PDF — Clean Up Document Photos',
    metaDescription:
      'Turn phone photos of documents into a cleaner multi-page PDF in your browser. Crop, rotate, apply grayscale or B&W, then download.',
    h1: 'Clean up document photos into a PDF',
    intro:
      'Add photos of pages, crop each one, rotate it and apply a grayscale or B&W scan filter. Then download one A4 PDF. The photos are processed in your browser.',
    howToSteps: [
      {
        title: 'Add the page photos',
        body: 'Use one clear, well-lit photo per page. Each photo becomes one A4 page in the list order.'
      },
      {
        title: 'Crop and rotate',
        body: 'Select a page and use the crop sliders and rotate button so the document fills the frame upright.'
      },
      {
        title: 'Choose a filter',
        body: 'Keep Original, use Grayscale, try the B&W scan filter, or Brighten a dark photo.'
      },
      {
        title: 'Create the PDF',
        body: 'Select Create scanned PDF, check the page count and size, then download the file.'
      }
    ],
    faq: [
      {
        question: 'Does this tool detect the document edges automatically?',
        answer:
          'No. This version has no automatic edge detection, perspective correction or deskew. You crop and rotate each page by hand with the controls on the page.'
      },
      {
        question: 'Which filters are available?',
        answer:
          'Original, Grayscale, B&W scan and Brighten. The B&W filter uses a threshold with a soft edge; Brighten lifts dark pixels while keeping the colours.'
      },
      {
        question: 'Can I combine several pages into one PDF?',
        answer:
          'Yes. Add several photos, arrange them with the up and down buttons, then create one PDF. Each photo becomes one A4 page.'
      },
      {
        question: 'Will the PDF contain searchable text?',
        answer:
          'No. The pages are images, not OCR text. You cannot select or search the words in the PDF.'
      },
      {
        question: 'Does the tool remove shadows or replace the background?',
        answer:
          'No. It can brighten dark pixels and increase contrast, but it does not remove shadows, replace a background or fix a badly lit photo.'
      },
      {
        question: 'Are my document photos uploaded?',
        answer:
          'No. The photos are read, filtered and written into the PDF in your browser. The site loads analytics, but your photos are not sent to a server.'
      }
    ],
    relatedIds: ['jpg-to-pdf', 'image-compressor'],
    keywords: ['scan document online', 'photo to scanned pdf', 'document scan cleanup', 'scanned pdf from photo'],
    features: ['Crop and rotate each page', 'Grayscale or B&W', 'One multi-page PDF'],
    actionLabel: 'Open scan cleanup',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'cnic-photocopy',
    slug: 'cnic-photocopy',
    name: 'CNIC Photocopy',
    shortName: 'CNIC',
    category: 'print',
    icon: 'printer',
    description:
      'Place the front and back of a CNIC or another ID-1 card on one page, then print, save a PDF or download a PNG.',
    metaTitle: 'Print CNIC Front and Back on One A4 Page',
    metaDescription:
      'Put CNIC front and back on one A4 page at card size. Choose a layout, improve a phone photo, add a watermark, then print or save PDF.',
    h1: 'Print CNIC front and back on one A4 page',
    intro:
      'Add a photo or scan of each side, choose a layout and paper size, then print or save the sheet. The images are read and drawn in your browser.',
    howToSteps: [
      {
        title: 'Add the front and back',
        body: 'Upload a photo or scan of each side, or load the sample cards to try the layout.'
      },
      {
        title: 'Choose paper and layout',
        body: 'Keep A4 paper and the Centered stacked layout for a simple front-and-back sheet.'
      },
      {
        title: 'Check the preview',
        body: 'Keep the card scale at 100 percent and add a purpose watermark if you need one.'
      },
      {
        title: 'Print or save',
        body: 'Choose Print, Download PDF or Download PNG, then print at 100 percent scale.'
      }
    ],
    faq: CNIC_FAQ_ITEMS,
    relatedIds: ['photo-signature-resizer', 'image-compressor', 'passport-photo-maker'],
    keywords: ['cnic photocopy', 'cnic print', 'front and back', 'a4', 'id card'],
    features: ['Front and back on one page', 'A4, Letter, Legal and 3R', 'PDF, PNG or print'],
    actionLabel: 'Open CNIC photocopy',
    kind: 'tool',
    version: '3.0.0',
    status: 'live'
  },
  {
    id: 'pdf-to-jpg',
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG',
    shortName: 'PDF JPG',
    category: 'pdf',
    icon: 'file-image',
    description: 'Render every PDF page as a JPG image with a chosen scale and JPEG quality.',
    metaTitle: 'PDF to JPG — Convert PDF Pages to Images',
    metaDescription:
      'Convert PDF pages to JPG images in your browser. Choose the scale and JPEG quality, render every page and download the images without uploading.',
    h1: 'Convert PDF pages to JPG images',
    intro:
      'Add a PDF, choose the image scale and quality, then render each page as a separate JPG. The PDF is processed in your browser and is not uploaded.',
    howToSteps: [
      {
        title: 'Add the PDF',
        body: 'Choose one PDF and check the page count. Password-protected PDFs are skipped.'
      },
      {
        title: 'Choose scale and quality',
        body: '2x is a good default for readable text. High quality keeps more detail; Small makes smaller files.'
      },
      {
        title: 'Render the pages',
        body: 'Select Convert and wait while each page is drawn in order. The progress text shows the current page.'
      },
      {
        title: 'Download the JPGs',
        body: 'Download each page image separately. This version does not create a ZIP.'
      }
    ],
    faq: [
      {
        question: 'How do I convert PDF pages to JPG?',
        answer:
          'Add the PDF, choose a scale and JPEG quality, select Convert, then download each page image from the result list. The rendering happens in your browser.'
      },
      {
        question: 'What does the scale setting change?',
        answer:
          'Scale controls the output pixels. 1x is about 72 DPI, 1.5x is about 108 DPI and 2x is about 144 DPI. A larger scale gives a sharper image and a larger file.'
      },
      {
        question: 'Can I download all pages at once?',
        answer:
          'No. This version downloads each JPG separately and does not create a ZIP. A PDF with many pages means many download buttons.'
      },
      {
        question: 'Are protected PDFs supported?',
        answer:
          'No. Password-protected PDFs are skipped with a message. The tool does not remove or guess passwords.'
      },
      {
        question: 'Will the images contain searchable text?',
        answer:
          'No. The PDF pages are rendered as images, so text is not searchable and no OCR is performed.'
      },
      {
        question: 'Is my PDF uploaded?',
        answer:
          'No. The PDF is loaded and rendered in your browser. The site loads analytics, but your file is not sent to a server.'
      }
    ],
    relatedIds: ['jpg-to-pdf', 'split-pdf'],
    keywords: ['pdf to jpg', 'pdf to image', 'convert pdf to jpg', 'pdf page image'],
    features: ['Every page to JPG', 'Scale and quality', 'Runs in your browser'],
    actionLabel: 'Open PDF to JPG',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'passport-photo-maker',
    slug: 'passport-photo-maker',
    name: 'Passport Photo Sheet',
    shortName: 'Passport',
    category: 'print',
    icon: 'passport',
    description: 'Crop one passport photo and repeat it on a 4x6, A4, Letter or 3R sheet for printing.',
    metaTitle: 'Passport Photo Sheet Maker — 4x6, A4, Letter, 3R',
    metaDescription:
      'Make a passport photo sheet in your browser. Crop a 35x45 mm or 2x2 inch photo, repeat it on 4x6, A4, Letter or 3R, then print or download.',
    h1: 'Make a passport photo sheet',
    intro:
      'Add one photo, choose the passport size and paper, then print or download a sheet of identical copies. The photo is cropped and repeated in your browser.',
    howToSteps: [
      {
        title: 'Add a plain-background photo',
        body: 'Use a well-lit photo with the face centred and a plain, light background. The tool does not remove the background.'
      },
      {
        title: 'Choose the photo size',
        body: 'Pick 35 x 45 mm, 2 x 2 inch or a custom size in millimetres. Check the exact rule on your form.'
      },
      {
        title: 'Choose paper and copies',
        body: 'Select 4 x 6, A4, Letter or 3R, set the gap and margin, and fill the sheet or choose a copy count.'
      },
      {
        title: 'Print or download',
        body: 'Print at 100% scale, or download a PDF or PNG. Measure one photo on the first print before making more.'
      }
    ],
    faq: [
      {
        question: 'What passport photo sizes does this tool support?',
        answer:
          '35 x 45 mm, 2 x 2 inch and a custom size in millimetres. These are common sizes, not a claim about a specific portal; read the exact rule on your form.'
      },
      {
        question: 'Which paper sizes can I use?',
        answer:
          '4 x 6 inch, A4, Letter and 3R. The tool shows how many photos fit and lets you adjust the gap and page margin.'
      },
      {
        question: 'How many copies can I print?',
        answer:
          'Use Fill the sheet to repeat as many as fit, or choose a smaller number. Copies are centred in rows, and cut lines are optional.'
      },
      {
        question: 'Why does the printed size matter?',
        answer:
          'Print at 100% scale or actual size. A setting such as “fit to page” changes the photo size on paper. Measure the first print with a ruler before printing a full sheet.'
      },
      {
        question: 'Does the tool remove the background?',
        answer:
          'No. It crops the photo and repeats it. Use a plain, light background and keep the head centred. The tool does not replace the background or straighten a tilted photo.'
      },
      {
        question: 'Is my photo uploaded?',
        answer:
          'No. The photo is read, cropped and drawn onto the sheet in your browser. The site loads analytics, but your photo is not sent to a server.'
      }
    ],
    relatedIds: ['photo-signature-resizer', 'cnic-photocopy'],
    keywords: ['passport photo sheet', 'passport photo print', '4x6 passport photo', 'passport size photo'],
    features: ['35 x 45 mm and 2 x 2 inch', '4x6, A4, Letter, 3R', 'Print, PDF or PNG'],
    actionLabel: 'Open passport photo maker',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'fpsc-photo-maker',
    slug: 'fpsc-photo-maker',
    name: 'FPSC Photo Maker',
    shortName: 'FPSC Photo',
    category: 'photos',
    icon: 'passport',
    description: 'Prepare a recent passport-style JPG photo below 30 KB for FPSC General Recruitment applications.',
    metaTitle: 'FPSC Photo Maker — JPG Below 30 KB',
    metaDescription: 'Prepare a passport-style FPSC application photo as a JPG below 30 KB, check the exact byte size and download directly in your browser.',
    h1: 'Make an FPSC application photo under 30 KB',
    intro: 'Prepare a recent passport-style JPEG for FPSC General Recruitment without uploading your photo. The official guidance requires a JPG/JPEG below 30 KB; check your specific advertisement before submitting.',
    howToSteps: [
      { title: 'Choose a recent passport-style photo', body: 'Add a clear JPG, PNG or WebP photo. Use the framing and appearance required by your advertisement.' },
      { title: 'Prepare the JPG', body: 'Keep the original framing or use the optional portrait crop, and the JPG updates automatically.' },
      { title: 'Check and download', body: 'The tool targets 29,000 bytes and verifies the output is below 30,000 bytes. Review the face and details before uploading to FPSC yourself.' }
    ],
    faq: [
      { question: 'What photo size does FPSC require?', answer: 'The FPSC General Recruitment online application guide specifies a recent passport-size JPG or JPEG below 30 KB. Check the current advertisement for any additional conditions.' },
      { question: 'What pixel dimensions are required?', answer: 'The general FPSC guide does not specify fixed pixel dimensions. The optional portrait crop here is a convenience, not an official FPSC requirement.' },
      { question: 'Does the tool guarantee that FPSC will accept my photo?', answer: 'No. It checks the JPEG file size, not identity, pose, background, eligibility or acceptance by the portal. Review the official requirements and the image yourself.' },
      { question: 'Is my photo uploaded?', answer: 'No. Zaibi Tools prepares the file in your browser; you submit it independently to the relevant application portal.' }
    ],
    relatedIds: ['photo-signature-resizer', 'passport-photo-maker', 'image-compressor'],
    keywords: ['fpsc photo maker', 'fpsc photo size', 'fpsc photo 30kb', 'fpsc jpg', 'job application photo', 'passport photo under 30kb'],
    features: ['JPG below 30 KB', 'Optional portrait crop', 'Checks actual bytes'],
    actionLabel: 'Prepare FPSC photo',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'increase-image-size',
    slug: 'increase-image-size',
    name: 'Increase Image Size in KB',
    shortName: 'Increase KB',
    category: 'photos',
    icon: 'file-image',
    description: 'Increase a JPG to an exact target file size in KB without stretching its pixels. PNG and WebP can be converted to JPG first.',
    metaTitle: 'Increase Image Size in KB — 20KB, 30KB, 50KB or Custom',
    metaDescription: 'Increase a JPG image to an exact file size in KB while keeping its dimensions. Choose a target, verify actual bytes and download locally.',
    h1: 'Increase image file size in KB',
    intro: 'Make a small image file larger in bytes without stretching its dimensions. Choose the required target and check the output size. The tool outputs JPG; larger byte size does not increase visual quality.',
    howToSteps: [
      { title: 'Choose an image', body: 'Select a JPG, PNG or WebP. PNG or WebP files are converted to a still JPG first.' },
      { title: 'Set the exact target', body: 'Choose 20, 30, 50 or 100 KB, or enter a custom target. This tool uses 1 KB = 1,000 bytes.' },
      { title: 'Download and verify', body: 'Review the output, confirm the exact byte count and check your form accepts the result. The site cannot guarantee portal acceptance.' }
    ],
    faq: [
      { question: 'Can I increase a 5 KB or 10 KB photo to 20 KB?', answer: 'If the source JPEG is smaller than the target and the difference is large enough for valid metadata segments, the tool can increase the file size to exactly 20,000 bytes. Some images may need a different target.' },
      { question: 'Will this make my image sharper?', answer: 'No. Adding file bytes does not restore visual detail or increase resolution. PNG and WebP conversion to JPG can also change image quality and transparency.' },
      { question: 'Will the dimensions change?', answer: 'The tool preserves JPEG image data and pixel dimensions. PNG and WebP are encoded as JPG first without deliberately resizing them.' },
      { question: 'Does the result guarantee acceptance by a form?', answer: 'No. Some portals strip metadata or recalculate file size. Check the file and portal requirements before submitting.' }
    ],
    relatedIds: ['image-compressor', 'photo-signature-resizer', 'image-converter'],
    keywords: ['increase image size in kb', 'increase jpg size', '5kb to 20kb', '10 kb to 20 kb', 'increase photo size', 'exact file size'],
    features: ['Actual byte-count check', 'Keeps JPEG dimensions', 'No quality increase claim'],
    actionLabel: 'Increase image size',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'signature-background-remover',
    slug: 'signature-background-remover',
    name: 'Signature Background Remover',
    shortName: 'Signature Clean',
    category: 'photos',
    icon: 'signature',
    description: 'Clean paper shading from your own handwritten signature and export a transparent PNG or white-background JPG.',
    metaTitle: 'Signature Background Remover — Transparent PNG or White JPG',
    metaDescription: 'Clean the background of your own or an authorized handwritten signature, adjust the cleanup strength, trim the edges and download locally.',
    h1: 'Remove the background from a signature',
    intro: 'Isolate ink from a photo of your own or authorized handwritten signature. Adjust the cleanup strength, preview the result and download a transparent PNG or white-background JPG. Your image stays on your device.',
    howToSteps: [
      { title: 'Choose your signature image', body: 'Add a JPG, PNG or WebP of a signature you are permitted to use. A dark pen on plain light paper works best.' },
      { title: 'Adjust and preview', body: 'Change the cleanup strength and optional trim until the background is removed without losing important pen strokes.' },
      { title: 'Export', body: 'Choose transparent PNG or white JPG and download. Use the result only where an image-based signature is permitted.' }
    ],
    faq: [
      { question: 'Can I make a transparent signature PNG?', answer: 'Yes. Select transparent PNG as the output format after inspecting the cleaned preview; JPG instead uses a white background.' },
      { question: 'Will it work on shadows or ruled paper?', answer: 'Plain light paper with relatively dark ink gives the best result. Shadows, ruled lines and low-contrast photos can leave marks or remove fine strokes.' },
      { question: 'Does this create or authenticate a digital signature?', answer: 'No. It cleans a supplied image; it does not verify identity, create a cryptographic signature, or guarantee legal acceptance. Use only your own or authorized signature.' },
      { question: 'Are signature images uploaded?', answer: 'No. Processing and export take place in the browser without sending the image to a server.' }
    ],
    relatedIds: ['photo-signature-resizer', 'image-converter', 'photo-to-scanned-pdf'],
    keywords: ['signature background remover', 'transparent signature png', 'clean signature background', 'white background signature', 'signature photo'],
    features: ['Adjustable cleanup', 'Optional trimming', 'PNG or white JPG'],
    actionLabel: 'Clean signature background',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'compress-image-to-20kb',
    slug: 'compress-image-to-20kb',
    name: 'Compress Image to 20KB',
    shortName: '20KB',
    category: 'photos',
    icon: 'file-image',
    description: 'Open the image compressor with a 20KB target for strict upload forms.',
    metaTitle: 'Compress Image to 20KB Online in Your Browser',
    metaDescription:
      'Compress a JPG, PNG or WebP image to 20KB in your browser. Adjust quality and dimensions, check the result and download without uploading.',
    h1: 'Compress an image to 20KB',
    intro:
      'This page opens the image compressor with a 20 KB target already set. Use it for strict forms and small profile photos, then check that the face or text is still readable before you submit.',
    howToSteps: [
      {
        title: 'Add a clean source image',
        body: 'Use the sharpest photo you have. A simple background and a tight crop leave more detail at a very small file size.'
      },
      {
        title: 'Keep the 20KB target',
        body: 'The target is already set to 20 KB. Choose JPG unless the form explicitly accepts WebP.'
      },
      {
        title: 'Check the comparison',
        body: 'Drag the comparison slider and look at the face or signature. If it is too soft, use a smaller crop or a larger allowance.'
      },
      {
        title: 'Download and verify',
        body: 'Confirm the downloaded file is under 20 KB and that the portal accepts its format.'
      }
    ],
    faq: [
      {
        question: 'Can a photo still look good at 20KB?',
        answer:
          'A small photo can look acceptable, but fine detail will be reduced. A simple background, good lighting and a tight crop help more than any setting. Check the face at 100% before uploading.'
      },
      {
        question: 'Which format should I use for a 20KB image?',
        answer:
          'JPG is the safest choice for older forms and is usually efficient at small sizes. WebP can be smaller when the portal accepts it. PNG is lossless and ignores the target, so it is a poor choice for a strict KB limit.'
      },
      {
        question: 'Why does my image stay above 20KB?',
        answer:
          'Detailed textures, noise and a large pixel size all keep the file larger. The tool lowers quality and then resolution until it fits, but a complex image may need a smaller crop. The result panel tells you when the target cannot be reached.'
      },
      {
        question: 'Is 20KB enough for a signature?',
        answer:
          'It can be, especially for a small signature box. Use dark ink on white paper and crop close to the signature. If the strokes break up, use a larger KB allowance or a smaller pixel size.'
      }
    ],
    relatedIds: ['image-compressor', 'compress-image-to-50kb'],
    keywords: ['compress image to 20kb', 'photo to 20kb', 'jpg to 20kb', '20kb image'],
    features: ['20KB target preset', 'JPG, WebP or PNG', 'Runs in your browser'],
    actionLabel: 'Open the 20KB compressor',
    kind: 'landing',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'compress-image-to-50kb',
    slug: 'compress-image-to-50kb',
    name: 'Compress Image to 50KB',
    shortName: '50KB',
    category: 'photos',
    icon: 'file-image',
    description: 'Compare 50KB output with the original and keep more detail than a 20KB target.',
    metaTitle: 'Compress Image to 50KB Online — No Upload',
    metaDescription:
      'Compress a photo to 50KB in your browser. Keep more detail than 20KB, check the before-and-after preview and download the JPG or WebP file.',
    h1: 'Compress an image to 50KB',
    intro:
      'This page starts the image compressor at 50 KB. It is a common middle ground for profile photos and document uploads when 20 KB looks too soft but the portal still has a strict limit.',
    howToSteps: [
      {
        title: 'Start from a good original',
        body: 'Use the original camera or phone file rather than a screenshot or an already-compressed copy.'
      },
      {
        title: 'Use the 50KB target',
        body: 'The target is preset. JPG is the compatible default; try WebP only if the form accepts it.'
      },
      {
        title: 'Compare at full size',
        body: 'Open the preview and inspect the face, text and edges. Increase the target only if the form allows it.'
      },
      {
        title: 'Download the file',
        body: 'Check the reported KB and the downloaded file before you attach it to the form.'
      }
    ],
    faq: [
      {
        question: 'Is 50KB enough for a job application photo?',
        answer:
          'It depends on the portal. 50 KB leaves more detail than 20 KB and is often enough for a profile photo, but read the exact rule on the form. The tool cannot guarantee that an unknown portal will accept the result.'
      },
      {
        question: 'Should I choose JPG or WebP at 50KB?',
        answer:
          'Choose JPG when the form lists JPEG or JPG, or when you are unsure. WebP often produces a smaller file, but some older portals reject it. Use the format the form names.'
      },
      {
        question: 'Why is my PNG still large at a 50KB target?',
        answer:
          'PNG is lossless, so it ignores the KB target. Convert the export to JPG or WebP if the form allows it; those formats can lower quality to approach 50 KB.'
      },
      {
        question: 'Does the result land exactly on 50KB?',
        answer:
          'No. The tool aims to stay under the maximum, so the result can be a little smaller. Check the displayed size and choose a different target only if the portal allows it.'
      }
    ],
    relatedIds: ['image-compressor', 'compress-image-to-100kb'],
    keywords: ['compress image to 50kb', 'photo to 50kb', 'jpg to 50kb', '50kb image'],
    features: ['50KB target preset', 'Compare before and after', 'No upload'],
    actionLabel: 'Open the 50KB compressor',
    kind: 'landing',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'compress-image-to-100kb',
    slug: 'compress-image-to-100kb',
    name: 'Compress Image to 100KB',
    shortName: '100KB',
    category: 'photos',
    icon: 'file-image',
    description: 'Open the compressor at 100KB for forms and profiles that allow more detail.',
    metaTitle: 'Compress Image to 100KB Online in Your Browser',
    metaDescription:
      'Compress a JPG, PNG or WebP image to 100KB without uploading it. Keep more detail for forms, profiles and screens, then download the result.',
    h1: 'Compress an image to 100KB',
    intro:
      'This page starts the image compressor at 100 KB. Use it when the portal allows a little more room and you want a sharper face, document text or signature than a 20 KB or 50 KB target gives you.',
    howToSteps: [
      {
        title: 'Add the original image',
        body: 'A sharp original keeps more detail after re-encoding. Avoid starting from a screenshot of a compressed photo.'
      },
      {
        title: 'Keep the 100KB target',
        body: 'The preset is 100 KB. JPG is the compatible default; WebP is an option when the form accepts it.'
      },
      {
        title: 'Inspect the result',
        body: 'Check the face, small text and fine lines at 100% before downloading.'
      },
      {
        title: 'Confirm the portal rule',
        body: 'Make sure 100 KB is within the portal limit and that the accepted format matches your download.'
      }
    ],
    faq: [
      {
        question: 'What is a 100KB image useful for?',
        answer:
          'A 100 KB allowance gives a photo or scanned page more detail than 20 KB or 50 KB. It suits profile photos, form attachments and on-screen documents when the portal permits that size.'
      },
      {
        question: 'Is a 100KB image lossless?',
        answer:
          'No. JPG and WebP are re-encoded at a lower quality to approach the target. The comparison slider shows the difference; keep the target higher if the form allows it.'
      },
      {
        question: 'Should I use a preset or the original aspect ratio?',
        answer:
          'Use the original aspect ratio unless the form asks for a specific crop. Presets crop to a fixed frame and can remove part of a face or document. The photo resizer tool is better for exact pixel sizes.'
      },
      {
        question: 'Why not upload the original photo?',
        answer:
          'A portal may reject a large file or take longer to accept it. Compressing also re-encodes the image, which drops EXIF data such as GPS location. Keep the original file if you may need it later.'
      }
    ],
    relatedIds: ['image-compressor', 'compress-image-to-50kb'],
    keywords: ['compress image to 100kb', 'photo to 100kb', 'jpg to 100kb', '100kb image'],
    features: ['100KB target preset', 'More detail for forms', 'Runs in your browser'],
    actionLabel: 'Open the 100KB compressor',
    kind: 'landing',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'bulk-image-processor',
    slug: 'bulk-image-processor',
    pro: true,
    name: 'Bulk Image Processor · Pro unavailable',
    shortName: 'Batch images · Pro unavailable',
    category: 'photos',
    icon: 'image',
    description: 'Resize, watermark, convert and rename photos together. Save reusable settings and download a ZIP.',
    metaTitle: 'Bulk Image Processor | Pro',
    metaDescription: 'Preview bulk image resizing, watermarks and ZIP export. Pro is currently unavailable. Try the free multi-image compressor.',
    h1: 'Bulk Image Processor',
    intro: 'Prepare a set of images for a shop, portfolio or publication with matching dimensions, watermarks and filenames.',
    howToSteps: [
      { title: 'Choose photos', body: 'Select or drop JPG, PNG, WebP or browser-supported AVIF files.' },
      { title: 'Set up the batch', body: 'Choose a resize mode, format, quality or size target. Add optional text or a logo and a filename pattern.' },
      { title: 'Review results', body: 'Check the measured dimensions and bytes. Save images individually or download the successful results together.' }
    ],
    faq: [
      { question: 'Can I compress multiple photos for free?', answer: 'Yes. Image Compressor still processes multiple files without login. The Pro preview describes reusable workflows, watermarks, custom naming and ZIP export.' },
      { question: 'What does the preset save?', answer: 'It saves settings and the filename pattern in a local JSON file. Add watermark text or select a logo again after importing it.' },
      { question: 'What if a photo misses the size target?', answer: 'The tool keeps your chosen dimensions and flags the result. Save it individually or change the settings and try again.' }
    ],
    relatedIds: ['image-compressor', 'image-converter', 'crop-rotate-image'],
    keywords: ['batch images', 'watermark', 'ZIP', 'resize photos'],
    features: ['Reusable presets', 'Per-file results', 'ZIP export'],
    actionLabel: 'Explore Bulk Image Processor',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  },
  {
    id: 'bulk-pdf-generator',
    slug: 'bulk-pdf-generator',
    pro: true,
    name: 'Bulk PDF Generator · Pro unavailable',
    shortName: 'Bulk PDF · Pro unavailable',
    category: 'pdf',
    icon: 'files',
    description: 'Fill a PDF template for every row in a CSV and save the results as a ZIP.',
    metaTitle: 'Bulk PDF Generator from CSV | Pro',
    metaDescription: 'Preview PDF generation from CSV rows. Pro is currently unavailable. Merge existing PDFs for free.',
    h1: 'Bulk PDF Generator',
    intro: 'Turn a list of names, order numbers or other CSV data into personalized PDFs with one template.',
    howToSteps: [
      { title: 'Choose two files', body: 'Start with a UTF-8 CSV with column headers and a PDF template.' },
      { title: 'Map and preview', body: 'Match columns to text fields or place text on a page. Check several records before exporting.' },
      { title: 'Save the batch', body: 'Use a column or row number for unique filenames. Download individual files, a ZIP or one combined PDF.' }
    ],
    faq: [
      { question: 'Can I use an Excel file?', answer: 'Export the worksheet as a UTF-8 CSV first. XLSX files are not supported.' },
      { question: 'Can I fill a PDF without form fields?', answer: 'Yes. Choose a column and tap the preview to place text. There is no OCR or automatic field detection on flat pages.' },
      { question: 'Is this a free tool?', answer: 'This Pro workspace is currently unavailable. The existing free PDF tools still work without an account.' }
    ],
    relatedIds: ['merge-pdf', 'split-pdf', 'jpg-to-pdf'],
    keywords: ['mail merge', 'CSV to PDF', 'bulk certificates', 'batch PDF'],
    features: ['CSV mapping', 'ZIP download'],
    actionLabel: 'Explore Bulk PDF Generator',
    kind: 'tool',
    version: '1.0.0',
    status: 'live'
  }
];

export function toolHref(tool: ToolEntry): string {
  return `/${tool.slug}`;
}

export function getToolById(id: string): ToolEntry | undefined {
  return TOOLS.find((tool) => tool.id === id);
}

export function getToolBySlug(slug: string): ToolEntry | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function requireTool(slug: string): ToolEntry {
  const tool = getToolBySlug(slug);
  if (!tool) throw new Error(`Missing registry entry: ${slug}`);
  return tool;
}

export function getLiveTools(): ToolEntry[] {
  return TOOLS.filter((tool) => tool.status === 'live');
}

export function getNavTools(): ToolEntry[] {
  return TOOLS.filter((tool) => tool.status === 'live' && tool.kind === 'tool');
}

export function getLiveToolCategories(): { category: ToolCategory; label: string; tools: ToolEntry[] }[] {
  return TOOL_CATEGORY_ORDER.map((category) => ({
    category,
    label: TOOL_CATEGORY_LABELS[category],
    tools: getNavTools().filter((tool) => tool.category === category)
  })).filter((group) => group.tools.length > 0);
}

export function getRelatedTools(tool: ToolEntry): ToolEntry[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((related): related is ToolEntry => Boolean(related && related.status === 'live'));
}
