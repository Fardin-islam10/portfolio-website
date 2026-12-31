# Build With Fardin

My personal website. **Engineering ideas into useful software.** The six letters of my name, F-A-R-D-I-N, open the six parts of the site.

**Live site: [buildwithfardin.netlify.app](https://buildwithfardin.netlify.app/)**

![The home page: six coloured columns with the pixel letters F, A, R, D, I and N](images/readme-home.webp)

## What each letter opens

| Letter | Section | What's inside |
|---|---|---|
| **F** | Featured work | Seven projects. Each has its own page with the problem, my contribution, the architecture, real screenshots, the challenges and the limits |
| **A** | About me | A pixel desk where each object answers a question, and my education |
| **R** | Real experience | A hackathon final, my certificates, my CV and what I'm looking for |
| **D** | Developer stack | My tools, and which projects use each one |
| **I** | Ideas & learning | My engineering journal and what I'm learning in 2027 |
| **N** | Need me? | A form that opens WhatsApp with the message ready to send |

![About me: a pixel window, laptop, books and phone beside my photo](images/readme-desk.webp)

## Features

- Five colour themes, saved for the next visit
- Pixel artwork drawn with code on a canvas
- A window on the desk that shows day or night in Dhaka
- Layouts for laptops, small windows and phones
- Keyboard control: press a letter to open it and Esc to close it
- An optional terminal: type `help` to see the commands
- Less movement for people who turn animations off

## Made with

HTML, CSS and JavaScript, with no framework and no build step. Hosted on Netlify. I built it with help from Claude Code.

## Files

```
index.html              the home page
work/                   one page for each project
journal/                one page for each article
css/style.css           colours, sizes and layout
css/small-screens.css   changes for phones and small windows
css/pages.css           the project and journal pages
js/themes.js            the five colour themes
js/content.js           projects, tools, journal list, certificates, education and contact details
js/sections.js          builds the six sections
js/artwork.js           the pixel pictures above the letters
js/main.js              clicks, slideshow and form
js/terminal.js          the optional terminal
js/page.js              the colour button and keys on the other pages
images/                 pictures
cv/                     my CV
```

To change the text or add a project, edit `js/content.js`.

To change the learning plan, set a topic to `Planned`, `Learning now` or `Completed` in `LEARNING`. Nothing changes by itself.

To add an article, copy a page in `journal/`, change its text, and add one line to `JOURNAL` in `js/content.js` and one to `sitemap.xml`.

## Run it

Download the project and open `index.html` in a browser. There is nothing to install.

## Contact

[LinkedIn](https://www.linkedin.com/in/smfardinislam/) or [s.m.fardin75@gmail.com](mailto:s.m.fardin75@gmail.com)
