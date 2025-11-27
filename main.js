// ======================================================= المعطيات ==================================================== 
var score = 78;
var attendance = 82;
var cheatingFlag = false;

// ======================================================= prompet ==================================================== 
var score = Number(prompt("ادخل الدرجة (0-100):"));
var attendance = Number(prompt("ادخل نسبة الحضور (0-100):"));
var cheatingInput = prompt("هل الغش؟ اكتب yes أو no:");

// ======================================================= المطلوب ==================================================== 


if (cheatingFlag === true) {
console.log("النتيجة: مستبعد بسبب الغش.");
} else if (attendance < 60) {
console.log("النتيجة: راسب بسبب انخفاض الحضور.");
} else {
if (score >= 90 && score <= 100) {
    console.log('الدرجة: "A"');
} else if (score >= 80) {
    console.log('الدرجة: "B"');
} else if (score >= 70) {
    console.log('الدرجة: "C"');
} else if (score >= 60) {
    console.log('الدرجة: "D"');
} else if(score<60) {
    console.log('الدرجة: "F"');
} 

if (score >= 70 && attendance >= 90) {
    console.log("الحالة: مؤهل للتميز الأكاديمي.");
}
}