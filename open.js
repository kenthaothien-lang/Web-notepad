/** @type {HTMLInputElement} */
const OpenB = document.getElementById('openb')
const Open = document.getElementById('can_opener')
const Box = document.getElementById('textrinput')
const UNIVERSAL_BOX = document.getElementById('universal')
const SettingBtn = document.getElementById('stgBtn')
const Close = document.getElementById('CloseBtn')
/** @type {HTMLDialogElement} */
const Setting = document.getElementById('Setting')

// I love my code
OpenB.addEventListener("click", function Real_open() {
        Open.click()
})
Open.addEventListener("change", async function REAL_SUPER_100_PERCENT_CHANGE_SALE_99_PERCENT_BUY_NOW() {
        const texter = Open.files[0]
        if (!texter) return
        Box.value = await texter.text()
        Open.value = ''
} )
SettingBtn.addEventListener('click', () => {
        Setting.showModal()
})
Close.addEventListener("click", () => {
        Setting.close()
})
