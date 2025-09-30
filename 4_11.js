let choice = 2;
console.log('(1)--------------------------------');
switch (choice) {
    case 0: console.log('Level : A'); break;
    case 1: console.log('Level : B'); break;
    case 2: console.log('Level : C'); break;
    default: console.log('Level : F'); break;
}

console.log('\n(2)--------------------------------');
switch (choice) {
    case 0: console.log('Level : A');
    case 1: console.log('Level : B');
    case 2: console.log('Level : C');
    default: console.log('Level : F');
}

console.log('\n(3)--------------------------------');
switch (choice) {
    case 0: console.log('Level : A'); 
    case 1: console.log('Level : B'); 
    default: console.log('Level : F');
    case 2: console.log('Level : C');
}