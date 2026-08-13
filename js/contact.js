document.addEventListener("DOMContentLoaded",()=>{
  const f=document.querySelector("#contactForm"); if(!f)return;
  f.addEventListener("submit",e=>{
    e.preventDefault();alert("Thanks! Your message has been submitted in demo mode.");f.reset();
  }
  );
}
);
