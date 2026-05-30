# Video Editor Portfolio

This is a config-driven, premium dark-theme portfolio website.

## Edit Content Quickly

All editable content is in [config.js](config.js):

- Personal details (name, title, tagline, email, resume link)
- Profile and about images
- Portfolio categories and projects
- Showreel URLs
- Services
- Experience timeline
- Testimonials
- Social links
- Footer quick links
- Animated stats values

## How to Replace Videos

Each project in `projects` supports:

- YouTube embed: `videoType: "youtube"` and `videoUrl: "https://www.youtube.com/embed/..."`
- Vimeo embed: `videoType: "vimeo"` and `videoUrl: "https://player.vimeo.com/video/..."`
- Uploaded file: `videoType: "upload"` and `videoUrl: "assets/video.mp4"`

## Recommended Local Asset Setup

Create an `assets` folder and place your files there, for example:

- `assets/profile-hero.jpg`
- `assets/profile-about.jpg`
- `assets/videos/showreel.mp4`
- `assets/thumbs/project-1.jpg`

Then update paths in `config.js`.

## Run

Open `index.html` in your browser.

## Localhost Preview

Run a local server from this folder, then open the site in your browser:

```powershell
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in Chrome.
