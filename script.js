const button = document.getElementById('btn');
button.addEventListener('click', getAdvice);

function getAdvice() {
    const output = document.getElementById('output');
    fetch('https://api.adviceslip.com/advice')
        .then(response => response.json())
        .then(data => {
            const advice = data.slip.advice;
            output.textContent = advice;
        })
        .catch(error => {
            console.error('Error getting the advice:', error);
            output.textContent = 'Sorry, something went wrong. Please try again.';
        });
}
