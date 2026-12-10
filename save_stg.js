const Save = document.getElementById("saveme")
//cause im broke
const Word = document.getElementById("textrinput")
const Name = document.getElementById("my_api")
const Down = document.createElement('a')
const Copy = document.getElementById('control_c')

function Totally_not_down() {
    Down.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(textrinput.value);
    Down.download = (Name.value.trim() || 'file') + '.txt'
    Down.click()

}
Save.addEventListener("click", Totally_not_down)
