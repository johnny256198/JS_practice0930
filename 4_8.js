//윤년: 100의 배수가 아닌 4 또는 400의 배수
const fs = require('fs');
console.log("년도 입력");
let year = fs.readFileSync(0, 'utf-8').trim();
if((year%4==0 && year%100!=0) || year%400==0) {
    console.log(year, "년은 윤년입니다!");
}
else {
    console.log(year, "년은 윤년이 아닙니다!");
}