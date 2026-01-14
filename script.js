let bulbImage = document.getElementById('myImage')
let actionText = document.getElementById('action')
let lighton = false

bulbImage.addEventListener('click', function () {
    if (lighton === false) {

        bulbImage.setAttribute('src', 'bulbon.gif')
        lighton = true
        actionText.textContent = 'OFF'
    } else {
         bulbImage.setAttribute('src', 'bulboff.gif')
        lighton = false
        actionText.textContent = 'ON'
        
    }
})