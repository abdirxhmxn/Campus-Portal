const dropdown = document.getElementById('dropDown');

const subjectInput = document.getElementById('studentSubject');
const midtermInput = document.getElementById('studentGradeMidterm');
const finalInput = document.getElementById('studentGradeFinal');
const averageInput = document.getElementById('studentGradeAverage');

const updateButton = document.getElementById('update-button');
const deleteButton = document.getElementById('delete-button');


dropdown.addEventListener('change', (e) => {
    const selected = e.target.selectedOptions[0];
    subjectInput.value = selected.dataset.subject || '';
    midtermInput.value = selected.dataset.midterm || '';
    finalInput.value = selected.dataset.final || '';
    averageInput.value = selected.dataset.average || '';
});


updateButton.addEventListener('click', () => {
    const studentId = dropdown.value;

    if (!studentId) {
        alert('Please select a student');
        return;
    }

    fetch('/studentEdit', {
        method: 'put',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id: studentId,
            subject: subjectInput.value,
            midterm: midtermInput.value,
            final: finalInput.value,
            average: averageInput.value,
        }),
    })
        .then(res => {
            if (res.ok) return res.json()
        })
        .then(response => {
            console.log(response)
            window.location.reload()
        })
        .catch(error => console.log(error));
})