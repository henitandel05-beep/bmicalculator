# BMI Calculator Website

A beginner-friendly full-stack BMI Calculator built using Python, Flask, HTML, CSS, and JavaScript.

## Features

- Calculate BMI
- Display BMI category
- Input validation
- Responsive design
- Dark mode
- Reset option
- REST API
- Separate frontend and backend logic

## Technologies

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- REST API
- JSON

## BMI Formula

BMI = Weight / Height²

Weight should be entered in kilograms.

Height should be entered in meters.

## Project Structure

bmi-calculator/

├── backend/

│   ├── app.py

│   └── calculator.py

│

├── frontend/

│   ├── templates/

│   │   └── index.html

│   │

│   └── static/

│       ├── css/

│       │   └── style.css

│       │

│       └── js/

│           └── script.js

│

├── requirements.txt

└── README.md

## Installation

Create a virtual environment if needed.

Install Flask:

pip install -r requirements.txt

## Run the application

From the project root:

python backend/app.py

Then open:

http://127.0.0.1:5000

## API Endpoint

POST /api/calculate

Example request:

{
    "weight": 70,
    "height": 1.75
}

Example response:

{
    "bmi": 22.86,
    "category": "Normal weight",
    "weight": 70,
    "height": 1.75
}

## Learning Outcomes

This project helps practice:

- Python functions
- Flask
- REST APIs
- JSON
- HTML
- CSS
- JavaScript
- DOM manipulation
- fetch()
- Input validation
- Responsive UI
- Error handling