# Multi Image Print

Web app to print a repeated image in a grid layout. Upload an image, configure columns, rows, and spacing, then generate a print-ready view directly from the browser.

## Features

- Image upload with live preview
- Configurable columns (1–20), rows (1–50), and gap (0–20 mm)
- Responsive CSS grid optimized for printing
- Direct printing via `window.print()`
- Form validation with error messages
- No external UI dependencies — just React + Vite

## Tech Stack

- **React 19** with TypeScript
- **Vite 8** (beta)
- **React Compiler** (babel-plugin-react-compiler)
- **ESLint** with React Hooks and TypeScript rules

## Getting Started

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Usage

1. Open the app in your browser
2. Select an image from your device
3. Adjust columns, rows, and spacing between images
4. Click **Generate**
5. Use the **🖨️ Print** button to print or save as PDF

## Project Structure

```
src/
├── App.tsx              # Main component (grid / form)
├── main.tsx             # Entry point
├── index.css            # Global styles + print styles
├── components/
│   └── form.tsx         # Configuration form
├── context/
│   └── web.tsx          # Global context (image, size, rows, gap)
└── hooks/
    └── useWeb.ts        # Hook to access context
```

## License

MIT
