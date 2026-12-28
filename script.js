const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const tenureInput = document.getElementById("tenure");

const amountLabel = document.getElementById("amount-label");
const rateLabel = document.getElementById("rate-label");
const tenureLabel = document.getElementById("tenure-label");

const emiVal = document.getElementById("emi-val");
const interestVal = document.getElementById("interest-val");
const totalVal = document.getElementById("total-val");

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function calculateEMI() {
  const principal = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const years = Number(tenureInput.value);

  amountLabel.textContent = inr.format(principal);
  rateLabel.textContent = `${annualRate.toFixed(1)}%`;
  tenureLabel.textContent = `${years} ${years === 1 ? "yr" : "yrs"}`;

  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayable = emi * months;
  const totalInterest = totalPayable - principal;

  emiVal.textContent = inr.format(Math.round(emi));
  interestVal.textContent = inr.format(Math.round(totalInterest));
  totalVal.textContent = inr.format(Math.round(totalPayable));
}

[amountInput, rateInput, tenureInput].forEach((input) => {
  input.addEventListener("input", calculateEMI);
});

calculateEMI();
