function volume(r,h){
      return Math.PI*r**2*h;
}
let total= volume(7,10);
console.log(total.toFixed(2));

// arrow function
const multiple=function(n){
    return n*n
}

console.log(multiple(5));

//arrow function short
const square = (n)=>n*n;
console.log(square(5));

function gret(name="dishan"){
    console.log("hello"+name);
}
gret();
  
//function in to function
  function add(a,b){
     return a+b;
  }
  function displaysum() {
    let result= add(6,8);
    console.log (result);
  }
  displaysum();

  //question work
  function salary(salary1,salary2) {
     return salary1+salary2
    
  }
  function incomesalary(){
     return salary/10;

  }

  function totalsalary(){
       let sal=salary(5000,8000);
       let inco=incomesalary(sal);
       let total=sal+inco;
       console.log(sal);
       console.log(inco);
       console.log(total);
  }
  totalsalary();