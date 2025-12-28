const arr = [1, 2, 3, 4, 5]

 const data = arr.filter((ele)=> ele > 2)

// console.log(data)

Array.prototype.myFilter = function (cb) {
    let res = [];

    for (let i = 0; i < this.length; i++) {
        if(cb(this[i]))
        res.push(this[i]); // element, index, array
    }
    return res;

}

const res = arr.myFilter(ele => ele > 3)
console.log(res)