
const db = require("./database");

const insert = db.prepare(`
    INSERT INTO internships (title, company, location, description)
    VALUES (?, ?, ?, ?)
`);

const internships = [
    ["Web Developer Intern", "Google", "Bangalore", "Learn web development"],
    ["Software Engineer Intern", "Microsoft", "Hyderabad", "Work on software projects"],
    ["Frontend Developer Intern", "Amazon", "Chennai", "Build user interfaces"],
    ["Java Developer Intern", "TCS", "Kolkata", "Learn Java programming"]
];

for (const internship of internships) {
    insert.run(...internship);
}

console.log("Sample internship data inserted successfully!");

db.close();
