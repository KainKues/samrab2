'use strict'

let students = [
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    {
        name: "Елгазина Валерия Олеговна",
        course: "Базовый курс",
        group: 2,
        tel: +79280666334,
        email: "velgazina@gmail.com",
    },
    
    
]

const tableSt = document.querySelector('.students__list');

function uploadStudent(student){
    let newStudent = document.createElement('tr');
    newStudent.innerHTML = `
            <td class="students__name">${student.name}</td>
            <td class='students__course'>${student.course}</td>
            <td class="students__group">${student.group}</td>
            <td class="students__tel">${student.tel}</td>
            <td class="students__email">${student.email}</td>`
    tableSt.appendChild(newStudent);
}

students.forEach(student => {
    uploadStudent(student);
})

function addNewStudent(event){
    event.preventDefault();
    let newStudentInputs = document.querySelectorAll('.new-student input');
    let keys = ['name', 'course', 'group', 'tel', 'email'];
    let student = {};
    let fullName = `${newStudentInputs[0].value} ${newStudentInputs[1].value} ${newStudentInputs[2].value}`;
    student[keys[0]] = fullName;
    student[keys[1]] = newStudentInputs[3].value;
    student[keys[2]] = newStudentInputs[4].value;
    student[keys[3]] = newStudentInputs[5].value;
    student[keys[4]] = newStudentInputs[6].value;
    students.push(student);
    uploadStudent(student);
    newStudentInputs.forEach(input => {
        input.value = "";
    })
}


