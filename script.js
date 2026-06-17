const button = document.getElementById('btn');
button.addEventListener('click', getAdvice);

function getAdvice() {
    const output = document.getElementById('output');
    output.textContent = 'Loading advice...'; // Show loading message while fetching advice because fetching takes time...
    button.disabled = true; // Disables the button to prevent multiple clicks while the program is fetching advice
    fetch('https://api.adviceslip.com/advice?timestamp=' + new Date().getTime())
        .then(response => response.json())
        .then(data => {
            const advice = data.slip.advice;
            output.textContent = advice;
        })
        
        .catch(error => {
            console.error('Error getting the advice:', error);
            output.textContent = 'Sorry, something went wrong. Please try again.';
        })
        .finally(() => {
            button.disabled = false; // Re-enables the button after fetching advice
        });
}
