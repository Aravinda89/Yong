# Yong 永

An interactive course in Chinese calligraphy (书法, *shūfǎ*), from holding the brush to signing a finished scroll.

**[Open the course](https://aravinda89.github.io/Yong/)**

- **21 lessons in five stages:** foundations, strokes, regular script, four more scripts, and composition. About two years at half an hour a day.
- **A practice board** you write on with a mouse, finger or stylus. It shows the order and direction of every stroke, offers four levels of help (trace, outline, beside, memory) and checks order, position and weight.
- **Six traditional brushes:** mixed hair, weasel, goat, long tip, small regular and bowl brush, each with its own shape, spring and ink.
- **Any character:** more than 9,000 come with a model and stroke order.
- **A composer** for squares, scrolls, couplets and fans, with signature, date and seal.

## Run it

It is a plain web page with no build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8765
```

Then go to <http://localhost:8765>. It needs an internet connection for the fonts and the stroke data. Progress is saved in your browser.

## Files

| File | What it holds |
|---|---|
| `lessons.js` | The text of the course |
| `figures.js` | Diagrams, stroke animations and exercises |
| `brush.js` | The brush, the character models and the checker |
| `brushes.js` | The six brushes: how they look and behave |
| `directions.js` | Stroke names, directions and arrows |
| `board.js` | The practice board |
| `compose.js` | The composer |
| `app.js`, `style.css`, `index.html` | Pages, progress, navigation and looks |

## Credits

The code is under the MIT licence. These parts are loaded from the web when the page runs and keep their own licences:

- Character outlines and stroke order: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) through [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data), Arphic Public License
- Fonts from Google Fonts: Ma Shan Zheng, Zhi Mang Xing, Liu Jian Mao Cao, LXGW WenKai TC, Alegreya and Alegreya Sans, SIL Open Font License

The seal and clerical characters were drawn for this course as beginner exercises. For serious study, copy a historical model.
