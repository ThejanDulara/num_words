# Number to Words Converter

A simple React + Vite application that converts numbers into words in real-time. Perfect for Excel users who need to paste formatted text.

## Features

- Real-time conversion as you type
- Copy to clipboard with Excel-compatible formatting (Calibri, 11pt)
- Supports decimal numbers
- Supports negative numbers
- Clean and modern UI

## Installation

1. Extract the zip file
2. Open terminal/command prompt in the project folder
3. Run the following commands:

```bash
npm install
```

## Running the Application

After installation, run:

```bash
npm run dev
```

The application will start and show you a local URL (usually http://localhost:5173)

Open this URL in your browser to use the application.

## Usage

1. Type any number in the input field
2. The number will be instantly converted to words below
3. Click "Copy to Clipboard" button
4. Paste into Excel - the text will have Calibri font at 11pt size

## Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## Examples

- Input: `123` → Output: `One Hundred Twenty Three Rupees Only`
- Input: `1000` → Output: `One Thousand Rupees Only`
- Input: `123.45` → Output: `One Hundred Twenty Three Rupees and Forty Five Cents Only`
- Input: `50.5` → Output: `Fifty Rupees and Fifty Cents Only`
- Input: `-50` → Output: `Minus Fifty Rupees Only`
