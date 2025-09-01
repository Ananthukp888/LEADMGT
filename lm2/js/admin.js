const adminLeads = [
     {id:1,name:"Alice",desc:"Interior design",status:"confirmed"},
     {id:2,name:"Bob",desc:"Renovation",status:"inprogress"}
   ];
   function renderAdminLeads() {
     const container = document.getElementById('admin-leads');
     container.innerHTML = "";
     adminLeads.forEach(lead => {
       const badge = `<span class="status-badge status-${lead.status}">${lead.status}</span>`;
       const card = document.createElement('div');
       card.className = "admin-lead-card";
       card.innerHTML = `<b>${lead.name}</b><br><span>${lead.desc}</span><br>${badge}`;
       container.appendChild(card);
     });
   }
   window.onload = renderAdminLeads;
   