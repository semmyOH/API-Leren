button.addEventListener('click', getadvice);
function getadvice() {
    fetch('https://api.adviceslip.com/advice')
        .then(response => response.json())
        .then(Data => {
            const advice = data.slip.advice;
            output.textContent = advice;
        })
    }