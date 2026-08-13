document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>document.querySelector("#siteSearch")?.focus()));
  document.querySelectorAll("[data-demo]").forEach(b=>b.addEventListener("click",e=>{
    const msg=e.currentTarget.dataset.demo;
    if(msg) alert(msg);
  }
  ));
}
);
