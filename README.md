# Training & Placement Cell - Feedback Page

A modern feedback page for Training and Placement Cell built with Next.js.

## Features

- Clean and modern UI design
- Responsive layout for all devices
- Comprehensive feedback form with:
  - Personal information fields
  - Placement information
  - Rating system
  - Feedback and suggestions sections
- Form validation
- Success message on submission

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the feedback page.

### Build

Build the application for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Feedback page component
│   ├── feedback.css        # Styles for feedback page
│   └── globals.css         # Global styles
├── package.json
├── next.config.js
└── tsconfig.json
```

## Customization

You can easily customize the form fields, styling, and colors by modifying:
- `app/page.tsx` - Form fields and logic
- `app/feedback.css` - Styling and colors
- `app/globals.css` - Background and global styles

