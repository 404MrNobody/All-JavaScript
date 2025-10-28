const student = {
  name : "adarsh",
  branch :"ece" ,
  section : "1"
};
console.log(student);

// dynamic key value 

const key = prompt("what do you want to add");
console.log(" 👉🏻:key",key);

const value = prompt(`what is value for ${key}`);
console.log("👉🏻: value", value);


// to add key value in side object
student[key]=value;

// hard coded key value 
student.ocuupation = "none";