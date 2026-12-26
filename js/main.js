import { featured, practice } from './projects.js';

let invertThemes = document.querySelector('.invert-themes');
let savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.dataset.theme = 'dark';
} else {
    document.documentElement.dataset.theme = 'light';
}
invertThemes.addEventListener('click', function () {
    if (document.documentElement.dataset.theme === 'dark') {
        document.documentElement.dataset.theme = 'light';
    } else {
        document.documentElement.dataset.theme = 'dark';
    }
    localStorage.setItem('theme', document.documentElement.dataset.theme);
});
let practiceCards = document.querySelector('.practice-cards');
for (let project of practice) {
    practiceCards.innerHTML += `<div class="card">
                    <h4>${project.title}</h4>
                    <p>${project.text}</p>

                    <div class="btns flex-row">
                        <a class="btn" href="${project.demo}" target="_blank">Live Demo</a>
                        <a class="btn" href="${project.code}" target="_blank">View Code</a>
                    </div>
                </div>  `;
}
let featuredCards = document.querySelector('.featured-cards');
for (let project of featured) {
    featuredCards.innerHTML += `<div class="card">
                    <h4>${project.title}</h4>
                    <p>${project.text}</p>
                    <div class="img-wrapper">
                        <img src="${project.image}" alt="home-page-in-bookly" class="img" />
                    </div>
                    <div class="btns flex-row">
                        <a class="btn" href="${project.demo}" target="_blank">Live Demo</a>
                        <a class="btn" href="${project.code}" target="_blank">View Code</a>
                    </div>
                </div>`;
}
