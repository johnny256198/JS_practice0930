const readline=require('readline');
const rl = readline.createInterface({ //인터페이스 객체생성
    input: process.stdin,
    output: process.stdout
});

let student, kor, math, total, avg;
let msg = ["이름 ?", "국어 시험성적은 ?", "수학 시험성적은 ?"];
let data = [], i=0;
console.log(msg[i]);
rl.on("line", function(line){
    if(!line) {rl.close();}
    else {
        data.push(line); ++i;
        if (i>2) rl.close();
        else console.log(msg[i]);
    }
})

//입력 문자열 처리
rl.on("close", function() {
    student = data[0]; kor = data[1]; math = data[2];
    total = Number(kor) + Number(math);
    avg = total/2;
    console.log('\n========================');
    console.log("이름 :", student);
    console.log("총점 :",total);
    console.log("평균 :", avg);
    console.log('==========================');
})