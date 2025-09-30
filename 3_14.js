const fs=require('fs');
let student;

console.log('이름 ?');
student=fs.readFileSync(0, 'utf-8').trim;
console.log('국어 시험성적은 ?');
kor=fs.readFileSync(0, 'utf-8').trim();
console.log('수학 시험성적은?');
math = fs.readFileSync(0, 'utf-8').trim();
total = Number(kor) + Number(math);
avg = total/2;
console.log('이름: ', student);
console.log('총점: ', total);
console.log('평균: ',avg);