console.log(new Date());

var months = ["January", "February", "March", "April", "May", "June","July", "August", "September","October", "November", "December"];

var now = new Date();
console.log("Current month: " + months[now.getMonth()]);

var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
console.log("Today is: " + days[new Date().getDay()]);

var today = new Date().getDay(); // 0 = sunday , 6 = saturday
if (today === 0 || today === 6) {
    console.log("It's Fun day");
}

var todaydate = new Date().getDate();
if (todaydate < 16) {
    console.log("First fifteen days of the month");
}

else {
    console.log("Last days of the month");
}

var currentDate = new Date(); // variable without declaration 
var milliseconds = currentDate.getTime(); // milliseconds since Jan 1, 1970
var minutes = milliseconds / (1000 * 60); // convert to minutes

console.log("Current Date: " + currentDate);
console.log("Elapsed milliseconds since January 1, 1970: " + milliseconds);
console.log("Elapsed minutes since January 1, 1970: " + minutes);

var dates = new Date();
var hours = dates.getHours();

switch (hours) {
    case hours < 12:
        console.log("It's AM");
        break;

    default:
        console.log("It's PM");
        break;
}

var laterdate = new Date(2020, 11, 31);
console.log("Later date: " + laterdate);

var ramadan2015 = new Date("June 18, 2015");
var newdate = new Date();

var diff = newdate.getTime() - ramadan2015.getTime();
var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
console.log(daysPassed + " days have passed since 1st Ramadan, 2015");

var start2015 = new Date("January 1, 2015 00:00:00");
var referenceDate = new Date();
var secondsPassed = Math.floor((referenceDate - start2015) / 1000);
console.log("On reference date " + referenceDate + ", " + secondsPassed + " seconds had passed since beginning of 2015.");

var currentDate = new Date();
var currentHour = currentDate.getHours();
var oneHourAgo = new Date(currentDate);
oneHourAgo.setHours(currentHour - 1);
console.log (
  "current date: " + currentDate +
  "\n1 hour ago, it was " + oneHourAgo
);

var currentDate1 = new Date();
var pastDate1 = new Date(currentDate1);
pastDate1.setFullYear(currentDate1.getFullYear() - 100);
console.log(
  "current date: " + currentDate1 +
  "\n100 years back, it was " + pastDate1
);

var age = prompt("Enter your age");
var currentYear = new Date().getFullYear();
var birthYear = currentYear - age;
alert("Your birth year is " + birthYear);

var customerName = "Abdullah";
var unitsConsumed = 410;
var chargePerUnit = 16;
var latePaymentSurcharge = 350;
var currentmonth = new Date().toLocaleString('default', { month: 'long' });

var netamount = unitsConsumed * chargePerUnit;
var grossamount = netamount + latePaymentSurcharge;

document.write("<h2>K-Electric Bill</h2>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + currentmonth + "</b><br>");
document.write("Net amount Payable(within due date): <b>" + netamount + "</b><br>");
document.write("Late Payment Surcharge: <b>" + latePaymentSurcharge + "</b><br>");
document.write("Gross Amount Payable (after due date): <b>" + grossamount + "</b><br>");