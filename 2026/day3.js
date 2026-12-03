import { readFile } from 'fs/promises';

let content = await readFile('./day3.txt', 'utf8');
// content = await readFile('./test.txt', 'utf8');

let lines = content.split('\n');

function p1() {
    let squares = 0;
    for(let i = 0; i < lines.length; i++){
        let trees = []
        for(let j = 0; j < lines[i].length; j++){
            if(lines[i][j] == "#"){
                trees.push(j);
            }
        }
        for(let j = 0; j < trees.length-1; j++){
            for(let k = j+1; k < trees.length; k++){
                let tree1 = trees[j];
                let tree2 = trees[k];
                let distance = tree2 - tree1;
                if(i+distance < lines.length){
                    if(lines[i+distance][tree1] == "#" && lines[i+distance][tree2] == "#") {
                        squares++;
                    }
                }
            }
        }
    }
    console.log(squares)
}

function completeSquare(tree1, tree2){
    let distance1 = tree2[0] - tree1[0];
    let distance2 = tree2[1] - tree1[1];

    let t1 = [tree1[0] - distance2, tree1[1] + distance1]
    let t2 = [tree2[0] - distance2, tree2[1] + distance1]

    return [t1, t2];

}

function p2(){
    let num = 0;
    let trees = [];
    for(let i = 0; i < lines.length; i++){
        for(let j = 0; j < lines[i].length; j++){
            if(lines[i][j] == "#"){
                trees.push([i,j]);
            }
        }
    }
    for(let i = 0; i < trees.length-1; i++){
        for(let j = i+1; j < trees.length; j++){
            const next2 = completeSquare(trees[i], trees[j]);
            if(next2[0][0] < lines.length && next2[0][1] < lines[0].length && next2[0][0] >= 0 && next2[0][1] >= 0 && next2[1][0] < lines.length && next2[1][1] < lines[0].length && next2[1][0] >= 0 && next2[1][1] >= 0) {
                if(lines[next2[0][0]][next2[0][1]] == "#" && lines[next2[1][0]][next2[1][1]] == "#"){
                    num++;
                }
            }
        }
    }
    console.log(num/2);
}

p2();