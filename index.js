let bmiForm = document.querySelector(".bmi-form");
bmiForm.addEventListener("submit",function (e){
    e.preventDefault();
    const form = e.target;

    const name = form.querySelector("#name").value;
    const height = +form.querySelector("#height").value;
    const weight = +form.querySelector("#weight").value;
    // console.log(height + 10 );
    console.log("Name:",name);
    console.log("Height:",height)
    console.log("Weight:",weight);
    let heightInMeters = height / 100;
    console.log(heightInMeters);
    let BMI = Number((weight / heightInMeters**2).toFixed(2));
    console.log(BMI);
    let result;
    if (BMI <= 18.5 ){
        console.log("You are thin");
        result="Thin";
    }
    else if(BMI >18.5 && BMI <= 25){
        console.log("You are Normal");
        result = "Normal";
    }
    else {
        console.log("You are fat");
        result="Fat";
    }
    if (!name || !height || !weight) {
    form.querySelector("#result").textContent = "Please fill all fields!";
    return;
    }

    form.querySelector("#result").textContent =` ${name.toUpperCase()},You are ${result}`;
});
document.querySelector("#reset").addEventListener("click",function(e){
    bmiForm.querySelector("#name").value="";
    bmiForm.querySelector("#weight").value="";
    bmiForm.querySelector("#height").value="";
    bmiForm.querySelector("#result").textContent= "";
});
