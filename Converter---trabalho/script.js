async function converte(){
    const value = document.getElementById("value").value;
    const coin = document.getElementById("coin").value;

    const url = `https://economia.awesomeapi.com.br/json/last/${coin}-BRL`

    const response = await fetch(url);
    const data = await response.json();

    const quotation = data[coin+"BRL"].bid;

    const result = value / quotation;

    document.getElementById("result").innerText = `Resultado: ${result.toFixed(2)} ${coin}`;

}