const socket= io({ transports: ["websocket"] });
const messageInput=document.getElementById("message")
const chatMessage=document.getElementById("chatMessage")

function sendMessage(){
    const message= messageInput.value.trim()
    if(message===""){
        alert("Please enter your message!")
        return;
    }
    socket.emit("chatMessage", message);
    messageInput.value="";
}
socket.on("chatMessage", (message)=>{
    const p = document.createElement("p")
    p.className = "message";
    p.textContent=message;
    chatMessage.appendChild(p);
    chatMessage.scrollTop=chatMessage.scrollHeight
})
messageInput.addEventListener("keypress", (event)=>{
    if(event.key=="Enter"){
        sendMessage();
    }
})