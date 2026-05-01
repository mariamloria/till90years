let calculatebmi = () =>{
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  height = height/100;
  let bmi = weight /(height*height);

  if(bmi < 18.5){
    document.getElementById("result").textContent = "ჭამე რამე, მოკვდები";
  }else if(bmi<24.9){
    document.getElementById("result").textContent = "Normal";
  }else if(bmi<29.9){
    document.getElementById("result").textContent = "Overweight";
  }else if(bmi<34.9){
    document.getElementById("result").textContent = "Obese";
  }else{
    document.getElementById("result").textContent = "Extremely obese";
  }
}

document.getElementById("calculate").addEventListener("click", calculatebmi);