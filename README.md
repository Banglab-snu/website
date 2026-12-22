# Bang Lab website

Static site for the Bang Lab (Seoul National University College of Medicine).

## Updating content

Edit only the files in `data/`:

- `data/news.js` — news items (any order; the site sorts by date)
- `data/publications.js` — papers (newest at the top; `lab:` lists lab members to show in bold)
- `data/people.js` — current members and alumni
- `data/gallery.js` — photos (full size in `img/gallery/`, small copy with the same name in `img/gallery/thumb/`)

Design lives in `css/site.css`, page text in `index.html`. No build step: the folder is the website.
