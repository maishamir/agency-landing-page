# Frontend Mentor - Sunnyside agency landing page solution

This is a solution to the [Sunnyside agency landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/agency-landing-page-7yVs3B6ef). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [About Me](#about-me)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page

### Screenshot

![](./desktop-img.png)

### Links

- Solution URL: [Solution URL](https://github.com/maishamir/agency-landing-page)
- Live Site URL: [Live Site](https://maishamir.github.io/agency-landing-page/)

## My process

### Built with

- Semantic HTML5 markup
- SCSS and mixins and variables
- Flexbox
- CSS Grid
- Mobile-first workflow
- ReactJS
- [React SVGR](https://react-svgr.com/)

### What I learned

I learned about ReactSVGR which makes importing svg's _super_ easy. It converts images into React components so that you can change the color and size of SVGs directly. Look at code snippets for examples below. It must be installed and added to
vite.config.js first. 


```html
import Logo from "../../assets/images/logo.svg?react"; //the `?react` is the
part that converts it into a component; 

<body>
  <Logo width="{124}" height="{24}" fill="red" className="footer__logo" />
</body>
```

```css
//applied this to my ~ * clickable * ~ bouncing arrow on Hero

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }

  60% {
    transform: translateY(-5px);
  }
}
```

## About Me

- Website - [Maisha](https://maishamir.github.io)
- LinkedIn - [@yourusername](https://linkedin.com/in/maishamir)
- Instagram - [@maisha.mir](https://instagram.com/maisha.mir)



