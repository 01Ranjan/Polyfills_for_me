
Array.prototype.myMap= function(callBack){
    let result=[]
    for(i=0;i<this.length;i++){
        result.push(callBack(this[i],i,this))
    }
    return result
}


console.log([1,2,3].myMap((elem=>(elem*2))));


