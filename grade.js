// პროგრამა ამოწმებს ქულას და გიწერს ჩააბარე თუ არა


const score = 87;

let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 51) {
    grade = "B";
} else {
    grade = "F";
}

const passed = score >= 51 ? "passed" : "not passed";


let description;

switch (grade) {
    case "A":
        description = "Excellent!";
        break;

    case "B":
        description = "Good job!";
        break;

    case "F":
        description = "You failed.";
        break;

    default:
        description = "Unknown grade.";
        break;
}


console.log("Score:", score);
console.log("Grade:", grade);
console.log("Status:", passed);
console.log("Description:", description);
