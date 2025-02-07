const panels = document.querySelectorAll('.panel');

panels.forEach((Panel) => {
    Panel.addEventListener('click',() => {
    removeActiveClasses()
       Panel.classList.add('active')

    })
})

function removeActiveClasses(){
    panels.forEach(Panel => {
        Panel.classList.remove('active')

    })
}