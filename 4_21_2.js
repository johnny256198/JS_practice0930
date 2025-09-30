const fs = require('fs');
let count=0, ch;
console.log("임의키(종료는 'q') 입력)) : ")
ch = fs.readFileSync(0, 'utf-8').trim();
while (ch != 'q') {
    count += 1;
    console.log(`${count} : ${ch} 키를 눌렀습니다!`);
    console.log("임의키(종료는 'q') 입력)) : ")
    ch = ch = fs.readFilesSync(0, 'utf-8').trim();
}
console.log("while문을 종료합니다");