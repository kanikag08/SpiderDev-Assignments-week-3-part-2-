const changeBtn = document.getElementById("changeColor");
const copyBtn = document.getElementById("copyColor");
const colorCode = document.getElementById("colorCode");

changeBtn.addEventListener("click", function(){

    const letters = "0123456789ABCDEF";

    let color = "#";

    for(let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random() * 16)];
    }

    document.body.style.backgroundColor = color;

    colorCode.textContent = color;

});

copyBtn.addEventListener("click", function(){

    navigator.clipboard.writeText(colorCode.textContent);

    alert("HEX Code Copied!");

});