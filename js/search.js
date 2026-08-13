document.addEventListener("DOMContentLoaded",()=>{
  const input=document.querySelector("#searchInput"), button=document.querySelector("#searchBtn"), results=document.querySelector("#searchResults");
  if(!input||!button||!results)return;
  const run=()=>{
    const q=input.value.trim().toLowerCase();
    results.querySelectorAll(".list-card").forEach(card=>card.style.display=(!q||card.innerText.toLowerCase().includes(q))?"grid":"none");
  };
  button.addEventListener("click",run); input.addEventListener("input",run);
}
);
