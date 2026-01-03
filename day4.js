let empoyee={
    name:"dishanth",
    age:21,
    deparment:"it",
    address:{
        city:"jaffna",
        zip:"40",
    },
    skills:[ 
             "personal skills",
             "ledership",
             "AI"

    ]
} 
console.log(empoyee.address.city);
console.log(empoyee["address"]["zip"]);
//destructure object to extract name and department
const{name,deparment}=empoyee;
console.log(name);
console.log(deparment);

empoyee.indruduce=function(){
    console.log(`hi my name is ${this.name}.I am working in ${this.deparment} department` )
};
 empoyee.indruduce();


 empoyee.indruduce=()=>{
     console.log(`hi my name is ${name}.I am working in ${deparment} department` )
 }
empoyee.indruduce();
//loop though skills array
empoyee.skills.forEach(skills => console.log(skills));

let student=[
     {Name:"kavi",score:50},
     {Name:"abi",score:20},
     {Name:"thuva",score:50},
     {Name:"sai",score:30},
];
// student.forEach(n=> console.log(n.Name));


// const score=student.filter(stu=> stu.score);

// const topstudent =student.map(student => student.score>45);
// console.log(topstudent);

const totalscore=student.reduce(Sum,student=>sum+student.score,0);
const avgscore = totalscore / student.length;
console.log(avgscore);

