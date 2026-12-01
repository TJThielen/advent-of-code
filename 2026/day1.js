import { readFile } from 'fs/promises';

const content = await readFile('./day1.txt', 'utf8');

const lines = content.split('\n');

function p1() {
    let map = new Map();
    let top = [];
    for(const line of lines){
        if(map.has(line)){
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    for(const [key, value] of map.entries()){
        top = [...top, {key, value}];
    }
    top.sort((a, b) => b.value - a.value);
    console.log(top[0].key * top[1].key * top[2].key);
}

function p2(){
    let map = new Map();
    let top = [];
    for(const line of lines){
        if(map.has(line)){
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    for(const [key, value] of map.entries()){
        top = [...top, {key, value}];
    }
    top.sort((a, b) => b.value - a.value);
    let length = top.length
    console.log(top[length - 1].key * top[length - 2].key * top[length - 3].key);
}

p2();