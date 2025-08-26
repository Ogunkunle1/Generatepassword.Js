const character = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function gen() {
    let pass ="";
    for (let i=0;i < 12; i++)pass += character[Math.floor(Math.random()*character.length)];
    document.getElementById("pass").value =pass;
}