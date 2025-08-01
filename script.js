document.getElementById("tipForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const bill = parseFloat(document.getElementById("bill").value);
  const tipPercent = parseFloat(document.getElementById("tip").value);
  const people = parseInt(document.getElementById("people").value);

  if (isNaN(bill) || isNaN(tipPercent)) return;

  const tipAmount = bill * (tipPercent / 100);
  const total = bill + tipAmount;

  document.getElementById("tipAmount").textContent = `$${tipAmount.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;

  const perPersonSection = document.getElementById("perPersonSection");

  if (!isNaN(people) && people > 1) {
    const perPerson = total / people;
    document.getElementById("perPerson").textContent = `$${perPerson.toFixed(2)}`;
    perPersonSection.classList.remove("hidden");
  } else {
    perPersonSection.classList.add("hidden");
  }

  document.getElementById("results").classList.remove("hidden");
});
