import { readFile } from 'fs/promises';

const content = await readFile('./day1.txt', 'utf8');

const lines = content.split('\n');

function p1() {
    let map = new Map();
    for(const line of lines){
        if(map.has(line)){
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    let top = Array.from(map);
    top.sort((a, b) => b[1] - a[1]);
    console.log(top[0][0] * top[1][0] * top[2][0]);
}

function p2(){
    let map = new Map();
    for(const line of lines){
        if(map.has(line)){
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    let top = Array.from(map);
    top.sort((a, b) => b[1] - a[1]);
    let length = top.length
    console.log(top[length - 1][0] * top[length - 2][0] * top[length - 3][0]);
}

p1();