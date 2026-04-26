const message =
"Дорогая Мария,\n\n" +
"Спасибо вам за доброту, заботу и тепло.\n" +
"Вы делаете этот мир светлее и лучше.\n\n" +
"С самыми тёплыми чувствами и благодарностью ❤️\n\n" +
"От вашей дочери Малики";

function openCard(){
  document.getElementById("env").style.display="none";
  document.getElementById("card").style.display="block";
  typeText();
}

/* печать текста */
function typeText(){
  let i=0;
  let text=document.getElementById("text");
  text.innerHTML="";

  function typing(){
    if(i<message.length){
      text.innerHTML += message[i] === "\n" ? "<br>" : message[i];
      i++;
      setTimeout(typing,30);
    }
  }
  typing();
}

/* Lottie */
lottie.loadAnimation({
  container: document.getElementById('anim'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'https://assets10.lottiefiles.com/packages/lf20_jcikwtux.json'
});