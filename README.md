# Pulindu Vidmal - Portfolio

Personal portfolio website built with React + Vite.

## Live Site
https://pulinduvidmal.github.io

## Structure

```
├── index.html          # Main site entry point
├── assets/            # Built assets (JS, CSS, images)
├── CV Pulindu Vidmal.pdf
├── portfolio-react/   # React source code
│   ├── src/          # Source files
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── data/        # JSON data files
│   │   └── style.css    # Styles
│   ├── public/       # Static assets
│   ├── package.json  # Dependencies
│   └── vite.config.js
└── README.md
```

## Development

```bash
cd portfolio-react
npm install
npm run dev
```

## Build & Deploy

```bash
cd portfolio-react
npm run build

# Copy built files to repo root
xcopy dist\* ..\ /E /I /Y

# Push to GitHub
git add .
git commit -m "Update"
git push origin main
```

## Data Files

Edit these files to update content:
- `portfolio-react/src/data/experience.json` - Work & Education
- `portfolio-react/src/data/projects.json` - Projects
- `portfolio-react/src/data/news.json` - News items
- `portfolio-react/src/data/blog.json` - Blog articles

## License
MIT
