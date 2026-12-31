const weightInput =
    document.getElementById("weightInput");

const heightInput =
    document.getElementById("heightInput");

const calculateBtn =
    document.getElementById("calculateBtn");

const resetBtn =
    document.getElementById("resetBtn");

const resultSection =
    document.getElementById("resultSection");

const bmiValue =
    document.getElementById("bmiValue");

const categoryBadge =
    document.getElementById("categoryBadge");

const resultMessage =
    document.getElementById("resultMessage");

const weightError =
    document.getElementById("weightError");

const heightError =
    document.getElementById("heightError");

const themeToggle =
    document.getElementById("themeToggle");


/* Calculate BMI */

calculateBtn.addEventListener(
    "click",
    calculateBMI
);


async function calculateBMI() {

    clearErrors();

    const weight =
        weightInput.value.trim();

    const height =
        heightInput.value.trim();


    if (!weight) {

        weightError.textContent =
            "Please enter your weight.";

        return;
    }


    if (!height) {

        heightError.textContent =
            "Please enter your height.";

        return;
    }


    calculateBtn.disabled = true;

    calculateBtn.textContent =
        "Calculating...";


    try {

        const response =
            await fetch(
                "/api/calculate",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        weight: weight,
                        height: height
                    })
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            showBackendError(
                data.error
            );

            return;

        }


        displayResult(data);


    } catch (error) {

        console.error(error);

        alert(
            "Unable to connect to the server."
        );


    } finally {

        calculateBtn.disabled = false;

        calculateBtn.textContent =
            "Calculate BMI";

    }

}


/* Display result */

function displayResult(data) {

    bmiValue.textContent =
        data.bmi;


    categoryBadge.textContent =
        data.category;


    if (data.category === "Underweight") {

        resultMessage.textContent =
            "Your BMI is below the normal range.";

    }

    else if (data.category === "Normal weight") {

        resultMessage.textContent =
            "Your BMI is within the normal range.";

    }

    else if (data.category === "Overweight") {

        resultMessage.textContent =
            "Your BMI is above the normal range.";

    }

    else {

        resultMessage.textContent =
            "Your BMI falls in the obesity range.";

    }


    resultSection.classList.remove(
        "hidden"
    );


    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* Backend error */

function showBackendError(message) {

    alert(message);

}


/* Clear errors */

function clearErrors() {

    weightError.textContent =
        "";

    heightError.textContent =
        "";

}


/* Reset */

resetBtn.addEventListener(
    "click",
    () => {

        weightInput.value = "";

        heightInput.value = "";

        clearErrors();

        resultSection.classList.add(
            "hidden"
        );

        weightInput.focus();

    }
);


/* Dark Mode */

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        const isDark =
            document.body.classList.contains(
                "dark"
            );


        localStorage.setItem(
            "darkMode",
            isDark
        );


        themeToggle.textContent =
            isDark
                ? "☀️"
                : "🌙";

    }
);


/* Load saved theme */

const savedTheme =
    localStorage.getItem(
        "darkMode"
    );


if (savedTheme === "true") {

    document.body.classList.add(
        "dark"
    );

    themeToggle.textContent =
        "☀️";

}