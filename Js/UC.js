
const from = document.querySelector(".sel1");
const to = document.querySelector(".sel2");
const amount = document.querySelector(".amount");
const res = document.querySelector(".res");
const status = document.querySelector(".status");

let timer;
let requestNumber = 0;
alret(hello)
async function convert() {

  const currentRequest = ++requestNumber;
  const number = Number(amount.value);
res.textContent = 500
  if (amount.value === "" || !Number.isFinite(number) || number < 0) {
    res.textContent = "Enter a valid amount";
    status.textContent = "";
    return;
  }

  res.textContent = "Loading...";
  status.textContent = "";

  try {
    let rate = 1;
    let date = "Same currency";

    if (from.value !== to.value) {
      const url = `https://api.api-ninjas.com/v1/unitconversion?amount=5&unit=meter`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Rate unavailable");
      }

      const data = await response.json();

      rate = data.rate;
      date = data.date;
    }

    if (currentRequest !== requestNumber) return;

    const converted = number * rate;

    res.textContent =
      new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 4
      }).format(converted) + " " + to.value;

    status.textContent = `Rate: ${rate} | Date: ${date}`;

  } catch (error) {
    if (currentRequest !== requestNumber) return;

    res.textContent = "Conversion failed";
    status.textContent = error.message;
  }
}

function scheduleConversion() {
  clearTimeout(timer);
  timer = setTimeout(convert, 300);
}

from.addEventListener("change", scheduleConversion);
to.addEventListener("change", scheduleConversion);
amount.addEventListener("input", scheduleConversion);

convert();