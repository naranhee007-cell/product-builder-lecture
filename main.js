
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const numberPlaceholders = document.querySelectorAll('.number-placeholder');

    generateBtn.addEventListener('click', () => {
        generateBtn.disabled = true;
        numberPlaceholders.forEach(placeholder => {
            placeholder.textContent = '';
            placeholder.style.backgroundColor = '#e9ecef';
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
        return Array.from(numbers);
    }

    function getNumberColor(number) {
        if (number <= 10) return '#f8d7da';
        if (number <= 20) return '#fff3cd';
        if (number <= 30) return '#d4edda';
        if (number <= 40) return '#d1ecf1';
        return '#e2d9f3';
    }
});
