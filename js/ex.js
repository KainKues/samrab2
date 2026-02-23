
let exercises = [
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    },
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    },
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    },
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    },
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    },
    {
        title: "Создать форму регистрации",
        date: "20.02.2026",
        desription:'Форма должна содержать поля ввода и кнопку отправк формы. Пустые поля к отправке недопустимы.',
    }
]

function uploadEx(exercise){
    let newEx = document.createElement("tr");
    newEx.innerHTML=`
                <td class="ex__title">${exercise.title}</td>
                <td class="ex__date">${exercise.date}</td>
                <td class="ex__desc">${exercise.desription}</td>`
    tableEx.appendChild(newEx);            
}


let tableEx = document.querySelector('.ex-list');
exercises.forEach(exercise => {
    uploadEx(exercise);
});


function addNewEx(event){
    event.preventDefault();
    let newExInputs = document.querySelectorAll('.new-ex input');
    let newExDescription = document.querySelector('#new-ex__description');
    let ex = {
        title: newExInputs[0].value,
        date: formatDate(newExInputs[1].value),
        desription: newExDescription.value,
    }
    exercises.push(ex);
    uploadEx(ex);
    newExInputs[0].value = "";
    newExDescription.value = ""; 
}




