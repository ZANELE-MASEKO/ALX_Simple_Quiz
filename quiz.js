function checkAnswer() {
    const correctAnswer= '4';

    const userinput =document.querySelector('input[name="quiz"]:checked');
    const userAnswer=  userinput.value;

    if (!userinput) {
        document.getElementById('feedback').textContent='Please secelect an answer';
        return;
    }

    if (userAnswer === correctAnswer) {
        document.getElementById('feedback').textContent='Correct! Well done.';
    }
    else {
        document.getElementById('feedback').textContent="That's incorrect. Try again!";
    }

}

document.getElementById('submit-answer').addEventListener('click',checkAnswer);