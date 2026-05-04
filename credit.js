let myForm = document.getElementById("scoreForm");
myForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let score = document.getElementById("score").value;
  let amount = document.getElementById("amount").value;
  let output = document.getElementById("grade");
  let result = "";
  
  switch (true) {
    case score >= 0 && score <= 3:
      output.innerHTML = "Not eligible to borrow";
      break;

    case score >= 4 && score <= 7:

     case amount <= 5000:
      output.innerHTML = " Eligible amount allowed: 5000";
      break;

      output.innerHTML = " You can only borrow up to 5000";

      break;

    case score >= 8 && score <= 10:

    case amount <= 10000:
      output.innerHTML = "Eligible Max allowed: 10000";
      break;

      output.innerHTML = " You can only borrow up to 10000";

      break;
    default:
      output.innerHTML = "Invalid credit score (0 to 10 only)";

      output.innerHTML = output;
  }
});
