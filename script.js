function createHeader() {
  const header = document.getElementById("header");

  if (!header) return;

  header.innerHTML = `
    <header class="header">
      <a href="index.html" class="logo">
        <span class="logo-icon">
          <i class="fa-solid fa-scale-balanced"></i>
        </span>
        <span>Smith Law</span>
      </a>

      <nav class="main-nav">
        <a href="index.html" class="nav-link" data-page="index.html">Home</a>
        <a href="about.html" class="nav-link" data-page="about.html">About</a>
        <a href="contact.html" class="nav-link" data-page="contact.html">Contact</a>
      </nav>

      <nav class="socials">
        <a href="#" class="social facebook" aria-label="Facebook">
          <i class="fa-brands fa-facebook-f"></i>
        </a>

        <a href="#" class="social whatsapp" aria-label="WhatsApp">
          <i class="fa-brands fa-whatsapp"></i>
        </a>

        <a href="#" class="social phone" aria-label="Phone">
          <i class="fa-solid fa-phone"></i>
        </a>
      </nav>
    </header>
  `;
}

function createFooter() {
  const footer = document.getElementById("footer");

  if (!footer) return;

  footer.innerHTML = `
    <footer class="footer">
      <div class="footer-column">
        <a href="index.html" class="logo">
          <span class="logo-icon">
            <i class="fa-solid fa-scale-balanced"></i>
          </span>
          <span>Smith Law</span>
        </a>
        <p>Professional legal services with integrity and excellence.</p>
      </div>

      <div class="footer-column">
        <h3>Quick Links</h3>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact Us</a>
      </div>

      <div class="footer-column">
        <h3>Contact Information</h3>
        <p>mrsmith@lawfirm.com</p>
        <p>+1 (555) 123-4567</p>
      </div>
    </footer>
  `;
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add("active");
    }
  });
}

createHeader();
createFooter();
setActiveNavLink();