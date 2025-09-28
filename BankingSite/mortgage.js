function mortCalc(event)
{
    event.preventDefault();

    //Collecting the variables from the form
    var loanAmount = parseFloat(document.getElementById("Amount").value);
    var income = parseFloat(document.getElementById("Income").value);
    var loanTerm = parseInt(document.getElementById("Term").value);
    var breakdown = document.getElementById("Breakdown");
    
    //Calculator validation
    //Ensures each area is filled
    if (loanAmount <= 0 || isNaN(loanAmount) ){
        breakdown.innerHTML = "Please insert loan amount" ;
        return ;
    }

    if (income <= 0 || isNaN(income) ){
        breakdown.innerHTML = "Please insert your income" ;
        return ;
    }

    if (loanTerm <= 0 || isNaN(loanTerm) ){
        breakdown.innerHTML = "Please insert loan term" ;
        return ;
    }


    //Actual calculator
    var r = 0.045 / 12;
    var n = loanTerm * 12;

    var monthlyPayment = (loanAmount * r * Math.pow((1 + r), n))/(Math.pow((1 + r), n) - 1);

    //Eligibility check
    var eligibilityCheck = 0.30 * income ;

    if (monthlyPayment < eligibilityCheck){

        //brealdown calculation
        var totalPayment = monthlyPayment * n;
        var totalInterest = totalPayment - loanAmount;
        var remainingIncome = income - monthlyPayment;

        //Breakdown display
        breakdown.innerHTML = 
        ` <strong>Your loan has been accepted:<strong><br>
        Your Monthly payment is £ ${monthlyPayment.toFixed(2)}<br>
        Your total payment is  £ ${totalPayment.toFixed(2)}<br>
        Your total interest is £ ${totalInterest.toFixed(2)}<br>
        Your remaining Income is £ ${remainingIncome.toFixed(2)}`;
    }

    //If the user isnt legible then this message will display
    else{
        breakdown.innerHTML = "Loan Denied: Your monthly payments exceed 30% of your income"
    }
} 


