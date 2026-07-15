function calculateBMI(){
    let w=parseFloat(document.getElementById("weight").value);
    let h=parseFloat(document.getElementById("height").value);
h=h/100;
    let bmi=w/(h*h);
    let category="";
    if(bmi<18.5){
        category="underweighted";
    }
    else if( bmi<26.5){
        category="normal weighted";
    }
    else if(bmi<29.5){
        category="overweighted";
    }
    else{
        category="obese";
    }
    document.getElementById("result").innerHTML="Your BMI is: "+bmi.toFixed(2) + "  and u are " + category;
    
    
}