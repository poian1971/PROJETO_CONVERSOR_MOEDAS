const convertButton = document.querySelector(".convert-button")
const currencyValueConverted = document.querySelector(".currency-value-to")
const currencySelectFrom = document.querySelector(".currency-select-from")
const currencySelectTo = document.querySelector(".currency-select-to")
const currencyValueToConvert = document.querySelector(".currency-value-from")

async function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

    const response = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,CAD-BRL,GBP-BRL,BTC-BRL")
    if (!response.ok) {
        throw new Error(`Falha ao buscar cotações: ${response.status}`)
    }
    const data = await response.json()

    const dolarToday = Number(data.USDBRL.bid);
    const euroToday = Number(data.EURBRL.bid);
    const dolarCanadenseToday = Number(data.CADBRL.bid);
    const libraToday = Number(data.GBPBRL.bid);
    const bitcoinToday = Number(data.BTCBRL.bid);

    // 1. Cria a tabela de consulta usando os mesmos nomes do seu HTML
    const rates = {
        real: 1,
        dolar: dolarToday,
        euro: euroToday,
        libra: libraToday,
        bitcoin: bitcoinToday,
        dolarcanadense: dolarCanadenseToday, // confira como está no value da sua <option>
    }

    console.log(rates["dolar"])

    // Fórmula mágica de conversão
    const resultado = (inputCurrencyValue * rates[currencySelectFrom.value]) / rates[currencySelectTo.value]

    if (currencySelectTo.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US",
            {
                style: "currency",
                currency: "USD"
            }).format(resultado)
    }

    if (currencySelectTo.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE",
            {
                style: "currency",
                currency: "EUR"
            }).format(resultado)
    }

    if (currencySelectTo.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(resultado);
    }

    if (currencySelectTo.value == "bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC",
            maximumFractionDigits: 8
        }).format(resultado);
    }

    if (currencySelectTo.value == "dolarcanadense") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
        }).format(resultado);
    }

    if (currencySelectTo.value == "real") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(resultado);
    }


    if (currencySelectFrom.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US",
            {
                style: "currency",
                currency: "USD"
            }).format(inputCurrencyValue)
    }

    if (currencySelectFrom.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE",
            {
                style: "currency",
                currency: "EUR"
            }).format(inputCurrencyValue)
    }

    if (currencySelectFrom.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue);
    }

    if (currencySelectFrom.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC",
            maximumFractionDigits: 8
        }).format(inputCurrencyValue);
    }

    if (currencySelectFrom.value == "dolarcanadense") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
        }).format(inputCurrencyValue);
    }

    if (currencySelectFrom.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(inputCurrencyValue);
    }

}

function changeCurrency() {
    const currencyNameFrom = document.getElementById("currency-name-from")
    const currencyNameTo = document.getElementById("currency-name-to")
    const currencyImageFrom = document.querySelector(".currency-img-from")
    const currencyImageTo = document.querySelector(".currency-img-to")

    if (currencySelectTo.value == "dolar") {
        currencyNameTo.innerHTML = "Dólar americano"
        currencyImageTo.src = "./assets/dolar.png"
    }

    if (currencySelectTo.value == "euro") {
        currencyNameTo.innerHTML = "Euro"
        currencyImageTo.src = "./assets/euro.png"
    }

    if (currencySelectTo.value == "dolarcanadense") {
        currencyNameTo.innerHTML = "Dólar Canadense"
        currencyImageTo.src = "./assets/dolar-canadense.png"
    }

    if (currencySelectTo.value == "libra") {
        currencyNameTo.innerHTML = "Libra"
        currencyImageTo.src = "./assets/libra.png"
    }

    if (currencySelectTo.value == "bitcoin") {
        currencyNameTo.innerHTML = "Bitcoin"
        currencyImageTo.src = "./assets/bitcoin.png"
    }

    if (currencySelectTo.value == "real") {
        currencyNameTo.innerHTML = "Real"
        currencyImageTo.src = "./assets/real.png"
    }

    if (currencySelectFrom.value == "dolar") {
        currencyNameFrom.innerHTML = "Dólar americano"
        currencyImageFrom.src = "./assets/dolar.png"
    }

    if (currencySelectFrom.value == "euro") {
        currencyNameFrom.innerHTML = "Euro"
        currencyImageFrom.src = "./assets/euro.png"
    }

    if (currencySelectFrom.value == "dolarcanadense") {
        currencyNameFrom.innerHTML = "Dólar Canadense"
        currencyImageFrom.src = "./assets/dolar-canadense.png"
    }

    if (currencySelectFrom.value == "libra") {
        currencyNameFrom.innerHTML = "Libra"
        currencyImageFrom.src = "./assets/libra.png"
    }

    if (currencySelectFrom.value == "bitcoin") {
        currencyNameFrom.innerHTML = "Bitcoin"
        currencyImageFrom.src = "./assets/bitcoin.png"
    }

    if (currencySelectFrom.value == "real") {
        currencyNameFrom.innerHTML = "Real"
        currencyImageFrom.src = "./assets/real.png"
    }

    convertValues()
}

currencySelectTo.addEventListener("change", changeCurrency)
currencySelectFrom.addEventListener("change", changeCurrency)

convertButton.addEventListener("click", convertValues)