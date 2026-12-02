import { readFile } from 'fs/promises';

const content = await readFile('./day2.txt', 'utf8');

let lines = content.split('\n');
let program = lines[0];
const path = "roygbv";
function p1() {
    let pos = 0;
    let i = 0;
    while(pos < program.length){
        if(program[pos] == path[(i+1)%6]) {
            pos++;
        }
        i++;
    }
    console.log(i)
}

function p2(){
    let total = 0;
    let map = new Map([
        ['r', 0],
        ['v', 0],
        ['b', 0],
        ['g', 0],
        ['y', 0],
        ['o', 0],
    ]);
    for (let i = 0; i < program.length; i++){
        map.set(program[i], map.get(program[i]) + 1)
    }
    let first = -1;
    let last = 0;
    if(map.get('r') > 0){
        last = 0;
        if(first == -1) {
            first = 0
        }
    }
    if(map.get('v')){
        last = 1;
        if(first == -1) {
            first = 5
        }
    }
    if(map.get('b')){
        last = 2;
        if(first == -1) {
            first = 4
        }
    }
    if(map.get('g')){
        last = 3;
        if(first == -1) {
            first = 3
        }
    }
    if(map.get('y')){
        last = 4;
        if(first == -1) {
            first = 2
        }
    }
    if(map.get('o')){
        last = 5;
        if(first == -1) {
            first = 1
        }
    }
    
    for(const val of map.values()){
        total += 6*val;
    }
    console.log(total - (last - first))
}

p2();