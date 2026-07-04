 //forEach() Function
//1
let studentNames = ['Rafia','Amna','Fatima','Zobia',"Muneeza"];
studentNames.forEach(function(studentsNames){
    console.log(studentsNames);
})

//2
let numbers = [1,2,3,4,5];
numbers.forEach(function(nums){
    console.log(nums);
})

//3
let fruits1 = ['Apple','Mango','Banana'];
fruits1.forEach(function(fruit1){
    console.log('I like ' + fruit1);
})

//4
let cities = ['Karachi','Lahore','Islamabad'];
cities.forEach(function(city){
    console.log(city.toUpperCase());
})

//5
let colors = ['red','green','blue'];
colors.forEach(function(color, i){
    console.log(color,i);
})

//11
let num = [1,2,3,4,5,6,7,8,9,10];
let count = 0;
num.forEach(function(nums2) {
    if (nums2 % 2 === 0) {
        count++;
    }
});
console.log(count);
 //map      
const student = new Map();
student.set('name','Ali');
student.set('age','18');
student.set('city','Karachi');


for (const item of student) {
    console.log(item);
}
console.log(student.delete('city'));
console.log(student.get('age'));
console.log(student.clear());
console.log(student);

let numbers1 = [10,20,30,40,50];
let result = numbers1.filter((num) => {
    return num > 25;
})
console.log(result);
let students = [
    {name:'Ali',marks:70},
    {name:'Ayesha',marks:10},
    {name:'Aliza',marks:60},
    {name:'Ahmed',marks:40},
    {name:'Azib',marks:90},
    {name:'Ahnaf',marks:100},
]


let passed = students.filter(students => student.marks >= 50);
console.log(passed);

// 12

let temperature = [25,30,40,50,18,23]
temperature.forEach(function(temp){
if(temp >= 30 ){
    console.log('hot');
    
}
else{
    console.log("cold");
    
}

})

// 13
let products = ['laptop','mouse','keyboard']
products.forEach(function (prod ,index) {

    console.log(index+1 + " " + prod);
    
    
})

// 14
let emails = [
"example@email.com",
"fatima@gmail.com",
"test@yahoo.com"
];

emails.forEach(function(email){

console.log("Sending email to: " + email);

});


// 15

let subjects = [
"Math",
"English",
"Science",
"Computer"
];
subjects.forEach(function(subject,index){
console.log(
(index + 1) + " : " + subject
);
});



// 6
let marks = [50,60,30,40,20,90,80.70]
marks.forEach(function(mark) {
    if(mark =>70 ){
        console.log("pass");
        
    }
    else if (mark => 60 ) {
        console.log("pass");
        
    } 
      else if (mark => 50 ) {
        console.log("pass");
        
    }
      else if (mark => 40 ) {
        console.log("pass");
        
    }
    else {
        console.log('fail');
        
    }
    
})


let ages = [50,60,30,40,20,90,80,70,19,14,16]
ages.forEach(function(age) {
    if(age =>18 ){
        console.log("adult");
        
    }
   
    else {
        console.log('minor');
        
    }
    
})
// 9
let animals = ['cat','goat','cow']
animals.forEach(function (animal) {
    console.log(animal.length);
    
    
})

// 10
let nom = [2,4,6]
nom.forEach(function(no) {
    console.log(no*no);
    
})

// set
let stud = new Map();
stud.set('name','ali')
stud.set('name','ahmed')
stud.set('name','sara')
stud.set('name','zain')
stud.set('name','ali')
console.log(
    stud
);
console.log(stud.get('name'));
console.log(stud.clear);


let map = new Map()
map.set('hamid','85')
map.set('ali','92')
map.set('sara','78')
console.log(map);

console.log(map.set('hamid','88'));
console.log(map.get('sara'));
console.log(map.delete('ali'));





// Given sentence
const sentence = "apple banana apple orange banana apple";

// 1. Split the sentence into words
const words = sentence.split(" ");

// 2. Store each word in a Map
const wordCount = new Map();

// 3. Count how many times each word appears
for (const word of words) {
    // If the word already exists in the map, increment its count
    // Otherwise, set it to 1
    if (wordCount.has(word)) {
        wordCount.set(word, wordCount.get(word) + 1);
    } else {
        wordCount.set(word, 1);
    }
}

// 4. Display the result
console.log("apple :", wordCount.get("apple"));
console.log("banana :", wordCount.get("banana"));
console.log("orange :", wordCount.get("orange"));

