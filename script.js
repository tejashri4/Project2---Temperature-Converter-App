function convertTemp()
{
    const inputTemp = parseFloat(document.getElementById("inputTemp").value);
    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const resultDiv = document.getElementById("result");

    if(isNaN(inputTemp))
    {
        resultDiv.innerText = "Please enter a valid Number !!";
        return;
    }

    let result;
    //Convert input to Celsius first
    let tempInCelsius;
    if(fromUnit ==="C")
    {
        tempInCelsius = inputTemp;
    }else if(fromUnit ==="F")
    {
        tempInCelsius = (inputTemp - 32)*5/9;      
    }else if(fromUnit ==="K")
    {
        tempInCelsius = inputTemp - 273.15;
    }

    //Convert Celsius to target unit
    if(toUnit ==="C")
    {
        result = tempInCelsius;
    }else if (toUnit ==="F")
    {
        result =(tempInCelsius * 9 / 5) + 32;
    }else if(toUnit ==="K")
    {
        result = tempInCelsius + 273.15;
    }

    resultDiv.innerText = `Converted Temperature : ${result.toFixed(2)} °${toUnit}`;
}
