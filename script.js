let size = 140;
let fillColor = '#005dff';
let emptyColor = '#eef3f6';
let backgroundColor = '#ffffff'
let borderWidth = 11;
let visibility = true;

const progressBlock = new ProgressBlock(size, fillColor, emptyColor, backgroundColor, borderWidth, visibility);

const progressBlockContainer = document.querySelector('.progress-block-container');
progressBlockContainer.append(progressBlock.HTML);


const valueInput = document.getElementById("progress-value-input");
valueInput.addEventListener("input", () => {
    progressBlock.setValue(Number(valueInput.value))
})

const animateToggle = document.getElementById("animate-toggle");
animateToggle.addEventListener("change", () => {
    progressBlock.setAnimated(animateToggle.checked);
})

const hideToggle = document.getElementById("hide-toggle");
hideToggle.addEventListener("change", () => {
    progressBlock.setHidden(hideToggle.checked);
})