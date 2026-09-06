# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Screenshot

![](./screenshot.png)

### Links

- [Solution page](https://www.frontendmentor.io/solutions/advice-generator-app-with-react-and-fetch-api-F0y6u6IOAl)
- [Live site](https://useful-advice-app.netlify.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- [React](https://react.dev/) - JS library

### What I learned

I learned how to set a loading state when the user fetches a new advice. While the app is fetching the data, the text displays a text saying that it's generating
a new advice. At the same time the button is disabled so the user cannot make multiple requests in one go.

Another thing was the glow effect when hovering over the dice button. In order to make it
smooth I added a pseudo-element using ```position: absolute```, setting transition
on the opacity property and then make it appear during hover.

```css
.btn {
  position: relative;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid hsl(var(--primary-clr));
    outline-offset: 4px;
  }

  &::after {
    content: "";
    display: block;
    position: absolute;
    inset: 0;
    border-radius: 50%;
    box-shadow: 0 0 32px 6px hsl(var(--primary-clr) / 0.5);
    opacity: 0;
    transition: opacity 450ms ease-out;
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
    }
}
```
```js
const [isLoading, setIsLoading] = useState(false);

{isLoading ? (
  <p>Generating Advice...</p>
):(
  <p className="advice-quote">
    <q>{error.length > 0 ? error : adviceSlip?.slip?.advice}</q>
  </p>
)}
```

Also setting an error in case the fetch operation fails:
```js
const [error, setError] = useState("");

try {
  const response = await fetch(baseUrl, {
    cache: "no-store", // Force firefox to pull a fresh response
  });

  if (!response.ok) {
    throw new Error("Could not fetch advice");
  }

  const data = await response.json();
  setAdviceSlip(data);
  setError("");
} catch (error) {
  console.log(error);
  setError("Couldn't generate advice");
}
```

### Continued development

I have to learn how to handle errors and display them to the user. I tried a very
simple approach in this project in case fetching the advice fails.


### Useful resources

- [React Interactivity](https://react.dev/learn/adding-interactivity) - This chapter
on React docs is excellent when it comes to handling user interaction and the basics
of handling state.
- [useEffect hook](https://react.dev/learn/synchronizing-with-effects) - The React
docs are very good when it comes to explaining the useEffect hook.

## Author

- Frontend Mentor - [@Shadowbest](https://www.frontendmentor.io/profile/Shadowbest)
