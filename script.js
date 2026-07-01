let text="C:\\users\\user"
let mode="command";
let text2=""
const date=new Date();
let hours=date.getHours();
let minutes=date.getMinutes();
let seconds=date.getSeconds();
let cuser;
if(hours<10){
    hours="0"+hours;
}
if(minutes<10){
    minutes="0"+minutes;
}
if(seconds<10){
    seconds="0"+seconds;
}

function write_text(){
    const br = document.createElement("br");
document.body.appendChild(br);
    cuser =document.createElement("span");
    cuser.textContent=text2;
    document.body.append(cuser);
    add_elements();
}

function add_elements(){
    const br = document.createElement("br");
document.body.appendChild(br);
    cuser =document.createElement("span");
    cuser.textContent=text+">";
    document.body.append(cuser);

    let input=document.createElement("input");
    input.id="inp";
    input.type="text";
    input.name="input";
    document.body.append(input);
}

function commands(input){
    console.log(input.value);
    if(input.value=="show commands"){
        console.log("funkce provedena");
       let manual =document.createElement("p");
       manual.textContent="color1-9 = změna barvy textu ; shutdown = vypnutí okna ; cd = změna složky ; echo = vypsaní textu ; time = zobrazení času ; systeminfo = zobrazí informace o systému ; clr = vyčištění textu";
       document.body.append(manual);
    }
    else if(input.value=="shutdown"){
        window.close();
    }
    else if(input.value=="cd"){
        mode="cd";
        const br = document.createElement("br");
document.body.appendChild(br);
    cuser =document.createElement("span");
    cuser.textContent=text+" jakou slozku chcete zvolit>";
    document.body.append(cuser);

      
    let input=document.createElement("input");
    input.id="inp";
    input.type="text";
    input.name="input";
    document.body.append(input);
    event.target.readOnly = true;
        event.target.placeholder = event.target.value;
        event.target.value = "";
        event.target.removeAttribute("id");
    return;
}
    else if(input.value=="echo"){
        mode="echo";
        const br = document.createElement("br");
document.body.appendChild(br);
    cuser =document.createElement("span");
    cuser.textContent=text+" co chete aby program řekl>";
    document.body.append(cuser);

      
    let input=document.createElement("input");
    input.id="inp";
    input.type="text";
    input.name="input";
    document.body.append(input);
    event.target.readOnly = true;
        event.target.placeholder = event.target.value;
        event.target.value = "";
        event.target.removeAttribute("id");
        return;
    }
    else if(input.value=="time"){
        let manual =document.createElement("p");
       manual.textContent=hours+":"+minutes+":"+seconds;
       document.body.append(manual);
    }
    else if(input.value=="systeminfo"){
        let manual =document.createElement("p");
       manual.textContent="OS : zimn os";
       document.body.append(manual);
       let manual1 =document.createElement("p");
       manual1.textContent="procesor : intel I156 15615615615615616k";
       document.body.append(manual1);
       let manual2 =document.createElement("p");
       manual2.textContent="grafická karta : rtx 9999999999999999 TI";
       document.body.append(manual2);
       let manual3 =document.createElement("p");
       manual3.textContent="disk : DDR 89 156Pb";
       document.body.append(manual3);
       let manual4 =document.createElement("p");
       manual4.textContent="paměť : 156Tb";
       document.body.append(manual4);
    } 
    else if (input.value == "color1") {
}
else if (input.value == "color2") {
}
else if (input.value == "color3") {
}
else if (input.value == "color4") {
}
else if (input.value == "color5") {
}
else if (input.value == "color6") {
}
else if (input.value == "color7") {
}
else if (input.value == "color8") {
}
else if (input.value == "color9") {
}
else if(input.value=="clr"){
    del();
}
    else{
        let manual =document.createElement("p");
       manual.textContent=text + "> takový příkaz neexistuje";
       document.body.append(manual);
    }

    
const colors = {
  color1: "red",  
  color2: "blue",
  color3: "green",
  color4: "yellow",
  color5: "orange",
  color6: "purple",
  color7: "pink",
  color8: "gray",
  color9: "brown"
};

document.body.style.color = colors[input.value] || document.body.style.color;
    
       add_elements();
       input.readOnly=true;
       input.placeholder=input.value;
       input.value=null;
       input.removeAttribute("id");
}

document.addEventListener("keydown",function(event) {
    if(mode=="command"){
    if(event.key == "Enter"){
        commands(document.getElementById("inp"));
    }}
    else if(mode=="cd"){
         if(event.key=="Enter"){
            text = event.target.value;

        event.target.readOnly = true;
        event.target.placeholder = event.target.value;
        event.target.value = "";
        event.target.removeAttribute("id");

        mode = "command";
        add_elements();
        }
    }
    else if(mode=="echo"){
        if(event.key=="Enter"){
            text2 = event.target.value;
             event.target.readOnly = true;
        event.target.placeholder = event.target.value;
        event.target.value = "";
        event.target.removeAttribute("id");

        mode = "command";
        write_text();
        }
    }
})

function del(){
    document.querySelectorAll('p').forEach(p => p.remove());
    document.querySelectorAll('span').forEach(span => span.remove());
    document.querySelectorAll('input').forEach(input => input.remove());
}
