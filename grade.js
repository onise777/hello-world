// პროგრამა ამოწმებს ქულას და გიწერს ჩააბარე თუ არა
// ეს არის შესწორებული

const score = 87;

let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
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

    case "C":
        description = "Well done!";
        break;

    case "D":
        description = "You can do better.";
        break;

    case "E":
        description = "Barely passed.";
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
