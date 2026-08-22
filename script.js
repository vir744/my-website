const themebtn=document.getElementById('theme-toggle');
if(themebtn){
    themebtn.addEventListener('click',()=>{
        // Body par light-theme class ko add/remove karega
        document.body.classList.toggle('light-theme');
        if(document.body.classList.contain('light-theme')){
            themebtn.textContents='☀️ Light';
        } else{
            themebtn.textContents='🌙 Dark';
        }
    })
}
const menuBtn = document.getElementById('menutoggle');
const siteNav = document.getElementById('sitenav');

if (menuBtn && siteNav) {
  menuBtn.addEventListener('click', () => {
    siteNav.classList.toggle('active');
  });
};

// Contact Form Handling
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Page reload hone se rokega

    // Input values read karna
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Yahan aap API call karke email bhej sakte hain
    alert(`Thank you, ${name}! Your message has been sent successfully.`);

    // Form clear karna
    contactForm.reset();
  });
}

