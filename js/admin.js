document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-edit]").forEach(btn=>btn.addEventListener("click",()=>{
    const row=btn.closest("tr"); const old=row?.querySelector("td")?.textContent.trim()||"Category";
    const name=prompt("Edit category name:",old);
    if(name) row.querySelector("td").textContent=name;
  }
  ));
  document.querySelectorAll("[data-delete]").forEach(btn=>btn.addEventListener("click",()=>{
    if(confirm("Delete this item?")) btn.closest("tr")?.remove();
  }
  ));
  document.querySelector("#addCategory")?.addEventListener("click",()=>{
    const name=prompt("New category name:");
    if(!name)return;
    const tbody=document.querySelector("#categoryTable tbody");
    if(tbody) tbody.insertAdjacentHTML("beforeend",`<tr><td>${name}</td><td>0</td><td>Today</td><td><span class="action" data-edit>Edit</span> <span class="action delete" data-delete>Delete</span></td></tr>`);
  }
  );
  document.querySelector("#mediaUpload")?.addEventListener("change",e=>{
    const grid=document.querySelector("#mediaGrid");
    [...e.target.files].forEach(file=>{
      const url=URL.createObjectURL(file);
      grid.insertAdjacentHTML("afterbegin",`<div class="media-card"><img src="${url}" alt=""><div class="media-name">${file.name}</div></div>`);
    }
    );
  }
  );
}
);
