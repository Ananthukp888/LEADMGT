const leads = [
     {id: 1, name: "Alice", email: "alice@email.com", phone: "9876543210", desc: "Interior design", status:"new"},
     {id: 2, name: "Bob", email: "bob@email.com", phone: "8765432109", desc: "Renovation", status:"new"}
   ];
   function renderLeads() {
     const container = document.getElementById('lead-list');
     container.innerHTML = "";
     leads.forEach(lead => {
       const card = document.createElement('div');
       card.className = "lead-card";
       card.innerHTML = `<b>${lead.name}</b><br><span>${lead.desc}</span>`;
       card.onclick = () => showLeadDetails(lead);
       container.appendChild(card);
     });
   }
   function showLeadDetails(lead) {
     const details = document.getElementById('lead-details');
     details.style.display = 'block';
     details.innerHTML = `
       <h3>Lead: ${lead.name}</h3>
       <p>Email: ${lead.email}</p>
       <p>Phone: ${lead.phone}</p>
       <p>Description: ${lead.desc}</p>
       <textarea id="note" placeholder="Call notes..."></textarea><br>
       <button onclick="confirmLead('${lead.id}')">Confirm</button>
       <button onclick="markUnresponsive('${lead.id}')">Mark Unresponsive</button>
     `;
   }
   function confirmLead(id) {
     Swal.fire("Confirmed!", "Lead marked as confirmed.", "success");
   }
   function markUnresponsive(id) {
     Swal.fire("Lead Requeued", "Lead returned to pool.", "info");
   }
   window.onload = renderLeads;
   