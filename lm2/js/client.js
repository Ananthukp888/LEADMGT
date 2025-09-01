function openNewProjectModal() {
     Swal.fire({
       title: "New Project Lead",
       html: `
         <input id="client-name" type="text" placeholder="Name" class="swal2-input"><br>
         <input id="client-email" type="email" placeholder="Email" class="swal2-input"><br>
         <input id="client-phone" type="tel" placeholder="Phone" class="swal2-input"><br>
         <textarea id="client-desc" placeholder="Describe your project..." class="swal2-textarea"></textarea>
         `,
       showCancelButton: true,
       confirmButtonText: "Submit"
     }).then(result => {
       if(result.isConfirmed) {
         Swal.fire("Thank you!", "Your lead has been received.", "success");
         // You can push the data to localStorage, API etc.
       }
     });
   }
   
   function toggleCompanyDetails() {
     const details = document.getElementById('company-details');
     details.style.display = details.style.display === 'none' ? 'block' : 'none';
   }
   