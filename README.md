# Web Development Project 1 - *Course To-Do List / Course Pathways*

Submitted by: **Paris-Riana Campbell**

This web app: **A React-based course board that displays curated learning pathways for software development, including coding, interview prep, and soft skills resources. Each course is displayed as a card with a title, description, and link to an external learning resource. The app uses reusable components, props, and dynamic rendering with JavaScript `.map()` to generate content efficiently.**

Time spent: **~2 hours**

---

## Required Features

The following **required** functionality is completed:

- [x] **The app has a cohesive, unique theme for events or resources relevant to a specific community**
  - [x] Header/title describing the theme is displayed

- [x] **At least 10 unique events or resources are displayed in a responsive card format**
  - [x] There are at least 10 cards displayed for 10 different events
  - [x] The cards should be displayed in an organized format (grid layout)
  - [x] Each card includes a title, description, and link to a resource

---

## Optional Features

The following **optional** features are implemented:

- [x] Buttons or links to related resources are on each card component
  - [x] All cards include clickable links that open external resources in a new tab
- [x] The site is responsive for both desktop and mobile formats
  - [x] Layout uses a responsive grid that adjusts based on screen size

---

## Additional Features

- Used React `.map()` to dynamically render cards from a data array instead of manually writing each component
- Added hover effects with CSS (card lift + glow animation)
- Styled cards with shadows, rounded corners, and spacing for improved UI
- Implemented external links that open in new tabs for better UX

---

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src="Recording%202026-06-09%20181939.gif" title="Video Walkthrough" width="100%" alt="Video Walkthrough" />

GIF created with ScreenToGif

---

## Notes

Main challenges included understanding how props are passed between components, debugging `.map()` rendering, and resolving Git merge conflicts when pushing to GitHub. Another challenge was learning how React uses a single root div and builds the UI dynamically instead of traditional HTML structure.

---

## License

    Copyright 2026 Paris-Riana Campbell

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.