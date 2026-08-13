document.addEventListener("DOMContentLoaded",()=>{
  const f=document.querySelector("#loginForm"); if(!f)return;
  f.addEventListener("submit",e=>{
    e.preventDefault();
    const email=document.querySelector("#email").value.trim();
    const pass=document.querySelector("#password").value.trim();
    if(email==="admin@techwrite.com" && pass==="admin123"){
      location.href="../admin/dashboard.html";
    }
    else alert("Demo login: admin@techwrite.com / admin123");
  }
  );
}
);
