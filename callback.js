function call(a,b, op) {
    return op(a,b);
};

call(2,3, add);

function add(a , b) {
    console.log(a+b);
}