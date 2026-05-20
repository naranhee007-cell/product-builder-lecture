
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const numberPlaceholders = document.querySelectorAll('.number-placeholder');
    const html = document.documentElement;

    // Theme Logic
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Generate Numbers Logic
    generateBtn.addEventListener('click', () => {
        generateBtn.disabled = true;
        numberPlaceholders.forEach(placeholder => {
            placeholder.textContent = '';
            placeholder.style.backgroundColor = 'var(--placeholder-bg)';
        });

        const numbers = generateUniqueNumbers();

        setTimeout(() => {
            numbers.forEach((number, index) => {
                setTimeout(() => {
                    const placeholder = numberPlaceholders[index];
                    placeholder.textContent = number;
                    placeholder.style.backgroundColor = getNumberColor(number);
                }, index * 200);
            });
            generateBtn.disabled = false;
        }, 500);
    });

    function generateUniqueNumbers() {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    }

    function getNumberColor(number) {
        if (number <= 10) return '#f8d7da';
        if (number <= 20) return '#fff3cd';
        if (number <= 30) return '#d4edda';
        if (number <= 40) return '#d1ecf1';
        return '#e2d9f3';
    }
});
