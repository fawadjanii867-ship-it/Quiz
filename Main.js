const questions = [
      {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin"],
        answer: "Paris"
      },
      {
        question: "What is 2 + 2?",
        options: ["3", "4", "5"],
        answer: "4"
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter"],
        answer: "Mars"
      },
      {
        question: "Who wrote 'Hamlet'?",
        options: ["Shakespeare", "Dickens", "Austen"],
        answer: "Shakespeare"
      },
      {
        question: "What is the boiling point of water?",
        options: ["90°C", "100°C", "110°C"],
        answer: "100°C"
      },
    ];

    // Shuffle function
    function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
    }

    shuffleArray(questions);
    questions.forEach(q => shuffleArray(q.options));

    let currentQuestion = 0;
    let userAnswers = [];
    let timer;
    let timeLeft = 60;

    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const resetBtn = document.getElementById("resetBtn");
    const resultEl = document.getElementById("result");
    const timerEl = document.getElementById("timer");
    const progressEl = document.getElementById("progress");

    // Load the current question and options
    function loadQuestion(index) {
      const q = questions[index];
      questionEl.textContent = `Q${index + 1}: ${q.question}`;
      optionsEl.innerHTML = "";

      q.options.forEach((opt) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "option";
        input.value = opt;
        if (userAnswers[index] === opt) input.checked = true;
        input.addEventListener("change", () => {
          userAnswers[index] = opt;
        });
        label.appendChild(input);
        label.appendChild(document.createTextNode(" " + opt));
        optionsEl.appendChild(label);
      });

      prevBtn.disabled = index === 0;
      nextBtn.disabled = false;
      resultEl.textContent = "";

      // Update progress bar
      progressEl.style.width = `${((index + 1) / questions.length) * 100}%`;
    }

    // Loading function
    function showLoadingThen(callback) {
      questionEl.textContent = "Loading...";
      optionsEl.innerHTML = "";
      setTimeout(callback, 1000);
    }

    // Display result
    function showResult() {
      let correct = 0;
      questions.forEach((q, i) => {
        if (userAnswers[i] === q.answer) correct++;
      });
      const incorrect = questions.length - correct;
      const message = correct >= 3
        ? `🎉 Congratulations! You got ${correct} correct and ${incorrect} wrong.`
        : `❌ Try Again. You got ${correct} correct and ${incorrect} wrong.`;
      questionEl.textContent = "Quiz Completed!";
      optionsEl.innerHTML = "";
      resultEl.textContent = message;
      nextBtn.disabled = true;
    }

    // Timer functionality
    function startTimer() {
      timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}s`;
        if (timeLeft === 0) {
          clearInterval(timer);
          showResult();
        }
      }, 1000);
    }

    // Event listeners
    nextBtn.addEventListener("click", () => {
      if (currentQuestion < questions.length - 1) {
        showLoadingThen(() => {
          currentQuestion++;
          loadQuestion(currentQuestion);
        });
      } else if (currentQuestion === questions.length - 1) {
        showResult();
      }
    });

    prevBtn.addEventListener("click", () => {
      if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion(currentQuestion);
        nextBtn.disabled = false;
      }
    });

    resetBtn.addEventListener("click", () => {
      clearInterval(timer);
      currentQuestion = 0;
      userAnswers = [];
      timeLeft = 60;
      resultEl.textContent = "";
      loadQuestion(currentQuestion);
      startTimer();
    });

    loadQuestion(currentQuestion);
    startTimer();