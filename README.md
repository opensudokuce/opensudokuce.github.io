# Open Sudoku: Community Edition website

Source of <https://opensudokuce.github.io/>: plain HTML, CSS and JavaScript, published by GitHub Pages without a build step.

To see it locally, run `python3 -m http.server` in this folder and open <http://localhost:8000/>.

## License

GNU GPL version 3, see [LICENSE](LICENSE).

This site is based on the [original Open Sudoku website](https://gitlab.com/opensudoku/opensudoku.gitlab.io) by
Óscar García Amor (GPL version 3). In December 2026 the pages, styles and generator page were rewritten, and the
source address in the puzzle files was changed.

- `js/sudoku.js`: [sudoku.js](https://github.com/einaregilsson/sudoku.js) by Einar Egilsson, MIT license (in the file),
  with a "very hard" level added by Óscar García Amor.
- `puzzles/*.opensudoku`: from [GNOME Sudoku](https://gitlab.gnome.org/GNOME/gnome-sudoku), collected by romario333
  and dracul.
- `puzzles/qqwing_*.sdm`: generated with [QQWing](https://qqwing.com/).
