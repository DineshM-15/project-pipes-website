// FAQ ACCORDION

const questions = document.querySelectorAll(".question");

questions.forEach(question => {

  question.addEventListener("click", () => {

    const answer = question.nextElementSibling;

    if(answer.style.display === "block"){
      answer.style.display = "none";
    }else{
      answer.style.display = "block";
    }

  });

});

// STICKY NAVBAR HIDE ON SCROLL

let prevScroll = window.pageYOffset;

window.onscroll = function(){

  let currentScroll = window.pageYOffset;

  const navbar = document.getElementById("navbar");

  if(prevScroll > currentScroll){
    navbar.style.top = "0";
  }else{
    navbar.style.top = "-100px";
  }

  prevScroll = currentScroll;

};
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const question = item.querySelector(".question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });

});