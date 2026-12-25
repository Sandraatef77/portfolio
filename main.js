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
