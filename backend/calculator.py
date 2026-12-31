def calculate_bmi(weight, height):
    """
    Calculate BMI using weight in kilograms
    and height in meters.
    """

    bmi = weight / (height/100 * height/100)

    return round(bmi, 2)


def get_bmi_category(bmi):
    """
    Return the BMI category based on the BMI value.
    """

    if bmi < 18.5:
        return "Underweight"

    elif bmi < 25:
        return "Normal weight"

    elif bmi < 30:
        return "Overweight"

    else:
        return "Obesity"