function checkgrade() {
let percentage = prompt("Enter your percentage:");

if(percentage>100){
    alert("Invalid Percentage");
}
else if(percentage<0){
    alert("Invalid Percentage");
}
else if(percentage>= 80){
    alert("A+ Grade");
}
else if(percentage>= 70){
    alert("A Grade");
}
else if(percentage>= 60){
    alert("B Grade");
}
else if(percentage>= 50){
    alert("C Grade");
}                       
else if(percentage>= 40){
    alert("D Grade");
}
else if(percentage>= 33){
    alert("E Grade");
}
else{
    alert("Fail");
}}

function checkpercentage() {
let totalMarks = prompt("Enter total marks:");
let marksObtained = prompt("Enter marks obtained:");
let result = (marksObtained / totalMarks) * 100;
alert("Your percentage is: " + result + "%");}