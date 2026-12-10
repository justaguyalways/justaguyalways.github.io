# justaguyalways.github.io

Personal website of Poornash Anandan Sangeetha, live at
[justaguyalways.github.io](https://justaguyalways.github.io).

It is a small Jekyll site that GitHub Pages builds automatically on every push
to `main`. Content is kept apart from the design, so most updates are a
few-line edit to one file.

## Updating content

| To change…                          | Edit                                   |
| ----------------------------------- | -------------------------------------- |
| Bio, intro line, research interests | `index.md`                             |
| Publications                        | `_data/publications.yml`               |
| News                                | `_data/news.yml` (newest at the top)   |
| Experience                          | `_data/experience.yml`                 |
| Honors and awards                   | `_data/honors.yml`                     |
| Education                           | `_data/education.yml`                  |
| Logo strip under the header buttons | `_data/affiliations.yml` (order = display order; images in `images/logos/`) |
| Name, email, profile links, CV file | `_config.yml`                          |

Each data file starts with a short comment describing its fields. To publish a
new CV, add the PDF to `files/` and update `cv` and `cv_updated` in
`_config.yml`.

## Design

- `_layouts/` and `_includes/` hold the page templates.
- `assets/css/main.css` holds all styling. The colours are defined once at the
  top as variables, for the dark (black and orange) and light (white and
  orange) themes. Dark is the default; the header toggle switches themes and
  remembers the visitor's choice.
- `assets/js/main.js` handles the theme toggle and the navigation highlight.

## Previewing locally

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.
