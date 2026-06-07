function add(a,...b){
    sum=0;
    for(let i=0;i<b.length;i++){
        sum=sum+b[i];
    }
    console.log(a+sum)
}
add(4,5,6,1,4,5,8,9)