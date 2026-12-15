# Vishvas Parmar · Software engineering portfolio

Static HTML, CSS and JavaScript for my Python backend and applied AI projects. Fonts, illustrations, portrait variants and the downloadable résumé are served locally.

## Run locally

From the repository root, start a static server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Stop the server with Ctrl+C.

## Deploy on Vercel

1. Import this GitHub repository and select the `main` branch.
2. Select **Other** as the framework preset and keep the root directory at `./`.
3. Leave the install and build commands empty. Use the repository root (`.`) as the output directory, then deploy.

No dependencies, environment variables or server functions are required. After deployment, check the project links, portrait and résumé download over HTTPS.

## Update content

Edit the project cards and dialog templates in `index.html`. Replace `Vishvas_Parmar_Resume.pdf` under the same filename to update the download. Keep the font and icon licenses with their assets.
