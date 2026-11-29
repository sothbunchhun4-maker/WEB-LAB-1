// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "Za",lastName: "Ben",batch:1,age: 20 },
  { firstName: "Bank",lastName: "Banh",batch:1, age: 22 },
  { firstName: "Calo",lastName: "Bia",batch:2, age: 21 },
  { firstName: "ZA",lastName: "Bon",batch:2, age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {age} newAge  - the student new age
 */
function updateStudentAge(firstName,lastName,batch,newAge) {
  let student = STUDENTS_DATA.find((s) => s.firstName === firstName&&s.lastName===lastName&&s.batch===batch );
  if (student) {
    student.age = newAge;
  }
}

// 1 - Update An age to 30
updateStudentAge("ZA","Bon",2, 30);

// 2 - Print the updated data
console.log(STUDENTS_DATA);
console.table(STUDENTS_DATA);