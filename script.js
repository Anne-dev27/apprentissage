const app= document.querySelector("#app")
const color=["red","blue","yellow"];
let i=0
setInterval(() => {
    app.style.backgroundColor=color[i];
    i++;
    if(i>color.length-1){
        i=0;
    }
}, 1000);

