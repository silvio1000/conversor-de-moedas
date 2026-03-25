const bandeiras = {
  BRL: "https://flagcdn.com/w40/br.png",
  USD: "https://flagcdn.com/w40/us.png",
  EUR: "https://flagcdn.com/w40/eu.png",
  JPY: "https://flagcdn.com/w40/jp.png",
  GBP: "https://flagcdn.com/w40/gb.png",
  CNY: "https://flagcdn.com/w40/cn.png"
};

const moedaDe = document.getElementById("moedaDe");
const moedaPara = document.getElementById("moedaPara");
const imgDe = document.getElementById("imgDe");
const imgPara = document.getElementById("imgPara");
const resultado = document.getElementById("resultado");

function atualizarBandeira(select, img) {
  const moeda = select.value;
  img.src = bandeiras[moeda];
}

moedaDe.addEventListener("change", () => {
  atualizarBandeira(moedaDe, imgDe);
  converter();
});

moedaPara.addEventListener("change", () => {
  atualizarBandeira(moedaPara, imgPara);
  converter();
});


async function converter() {
  const valor = document.getElementById("valor").value;
  const de = document.getElementById("moedaDe").value;
  const para = document.getElementById("moedaPara").value;
  const resultado = document.getElementById("resultado");

  if (!valor) {
    resultado.innerText = "Digite um valor válido";
    return;
  }

  try {

    const url = `https://api.exchangerate-api.com/v4/latest/${de}`;
    const response = await fetch(url);
    const data = await response.json();

    const taxa = data.rates[para];

    if (!taxa) {
      resultado.innerText = "Moeda não encontrada";
      return;
    }

    const convertido = valor * taxa;

    resultado.innerText = `${valor} ${de} = ${convertido.toFixed(2)} ${para}`;

  } catch (error) {
    resultado.innerText = "Erro ao obter taxas de câmbio";
    console.error(error);
  }
}