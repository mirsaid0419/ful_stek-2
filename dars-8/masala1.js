let str = "apple banana apple orange banana apple".split(" ");
let b=new Set(str)
let d=new Map()
for (let i of b){
    let count=0
    for ( let e of str )
        if(e===i) count++
    d.set(i,count) 
}
console.log(d);