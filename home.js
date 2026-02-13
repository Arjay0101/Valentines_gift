const gift1 = document.getElementById("gift1");
let count = 0;

function giftOne() {
  if (count % 1 === 0) {
    gift1.style.display = "block";
  }
  
}

function goBack(){
  if(count % 1 === 0){
    gift1.style.display = "none";
  }
  }


const gift2 = document.getElementById("gift2");

function giftTwo(){
   if (count % 1 === 0) {
    gift2.style.display = "block";
  }
  
}

function goBackAgain(){
  if(count % 1 === 0){
    gift2.style.display = "none";
  }
}