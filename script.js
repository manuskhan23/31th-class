document.write("Lets Start Coding:-<br>");
// // //Password Generator
// var rd =
//     "abcdefghigklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXZ1234567890!@#$%^&*()";
// var rdl = rd.length;
// var rp = "";
// for (var i = 1; i <= 15; i++) {
//     const rdn = Math.floor(Math.random() * rdl);
//     rp = rp + rd[rdn];
// }
// document.write(rp);
// //  // Palindrome Program

// var reverse = "";
// var word = "civic";
// var wordlenght = word.length;       
// for (var i = wordlenght; i <= 0; i--) {
//     reverse = reverse + word[i];
// }
// if (reverse===word) {
//     document.write("it is Palindrome word.<br>")
// }else{
//     document.write("it is not a Palindrome word<br>")
// }
// // date function
// var date=new Date();
// // //date type is not a string it is a object type.
// document.write(date.getMonth());
// var dayNames = ["اتوار", "پیر",' منگل',' بدھ'," جمعرات", "جمعہ", "ہفتہ"];
// var date=new Date()
// var DAY=date.getDay();
// document.write(dayNames[DAY])
const ramdanmilisec=new Date("17 Feb 2026").getTime()
const currenttime=new Date().getTime()
const diff=ramdanmilisec-currenttime
const month=diff/(1000*60*60*24*30)
document.write(Math.round(month))