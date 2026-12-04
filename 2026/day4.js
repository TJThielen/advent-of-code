import { readFile } from 'fs/promises';

let content = await readFile('./day4.txt', 'utf8');
// content = await readFile('./test.txt', 'utf8');

let lines = content.split('\n');

function getLineNum(line) {
    const possibilities = [];
    const existingLetters = new Set()
    for(let char of line){
        if(char != "?"){
            existingLetters.add(char);
        }
    }

    if(existingLetters.size == 0){
        existingLetters.add("a")
    }
    
    function getPossibilities(str, index){
        if(str.length == line.length){
            possibilities.push(str);
            return
        }
        if(line[index] != "?"){
            getPossibilities(str += line[index], index+1);
        } else {
            existingLetters.forEach((letter) => {
                getPossibilities(str + letter, index + 1)
            })
        }
        
    }

    function smallestNumOfArr(arr){
        let smallest = 999999;
        function minCopied(str){
            for(let i = 1; i <= str.length; i++){
                const pattern = str.slice(0, i);
                for(let j = 0; j < str.length; j++){
                    if(str[j] != pattern[j%i]){
                        break;
                    }
                    if(j == str.length-1){
                        return i;
                    }
                }
            }
            return undefined;
        }
        for(let i = 0; i < arr.length; i++){
            let n = minCopied(arr[i]);
            if(n != undefined && n < smallest){
                smallest = n;
            }
        }
        return smallest;
    }
    

    getPossibilities("", 0);

    let smallestOfLine = smallestNumOfArr(possibilities);
    return smallestOfLine;
}

function p1() {
    let num = 0;
    for(let i = 0; i < lines.length; i++){
        num += getLineNum(lines[i]);
    }
    console.log(num)
}

function p2(){
    let longStr = "";
    let solution = "";
    lines.forEach((line) => {longStr += line});

    loop:
    for(let i = 1; i < longStr.length; i++){
        let strArr = [];
        for(let j = 0; j < longStr.length; j+= i){
            strArr.push(longStr.substring(j, j+i));
        }
        
        const setArray = [];
        for(let k = 0; k < strArr[0].length; k++){
            let set = new Set()
            for(let j = 0; j < strArr.length; j++){
                if(strArr[j][k] != undefined){
                    set.add(strArr[j][k]);
                }
            }
            setArray.push(set);
        }
        
        for(let j = 0; j < setArray.length; j++){
            if(setArray[j].size >2 || (setArray[j].size == 2 && !setArray[j].has("?"))){
                continue loop;
            }
        }
        console.log(i);
        break;
    }
    
    console.log(solution);
}

p2();