let calculate = () =>{
    let age = parseInt(document.getElementById("age").value);
    let years = 90-age;
    if(age<90){
        document.getElementById("day").textContent=years*365;
        document.getElementById("week").textContent = years*52;
        document.getElementById("months").textContent = years*12;
        


    }else{
        let left = document.getElementById("left").textContent="You should be dead 😒"
        console.log(left);
    }

};


document.getElementById("btn").addEventListener("click", calculate);