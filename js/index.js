"use strict"

let studentsPage = document.querySelector('.students');
let exPage = document.querySelector('.ex');
function toggleVisible(page){
    if (page == studentsPage){
        studentsPage.classList.remove('vis');
        exPage.classList.add('vis');}
    else {
        studentsPage.classList.add('vis');
        exPage.classList.remove('vis');
    }
};

let newStudent = document.querySelector('.new-student');
let newEx = document.querySelector('.new-ex');

newStudent.addEventListener('submit', addNewStudent);
newEx.addEventListener('submit', addNewEx);

function todayDate(){
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('#new-ex__date').value = today;
}

function formatDate(dateString) {
    let date = new Date(dateString);

    let day = String(date.getDate()).padStart(2, '0');
    let month = String(date.getMonth() + 1).padStart(2, '0');
    let year = date.getFullYear();

    return `${day}.${month}.${year}`;
}

function openBlank(blank){
    todayDate();
    blank.style.display = "flex";
}
function closeBlank(blank){
    blank.style.display = "none";
}




