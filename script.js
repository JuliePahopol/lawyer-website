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

function createChatAssistant() {
    const chat = document.createElement("div");

    chat.innerHTML = `
    <div class="ai-chat-widget">
      <button class="ai-chat-toggle" aria-label="Open AI chat">
        <i class="fa-solid fa-comments"></i>
      </button>

      <div class="ai-chat-window">
        <div class="ai-chat-header">
          <div>
            <h3>AI Legal Assistant</h3>
            <p>Quick answers to common questions</p>
          </div>
          <button class="ai-chat-close" aria-label="Close chat">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="ai-chat-body">
          <div class="ai-message bot-message">
            Hello! I am your virtual legal assistant. Choose a question below and I will help you.
          </div>

         <div class="ai-questions">
  <div class="ai-faq-item">
    <button data-answer="services">What legal services do you provide?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="consultation">How can I book a consultation?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="documents">What documents should I prepare?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="price">How much does a consultation cost?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="location">Where is your office located?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="hours">What are your office hours?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="emergency">Can I contact you in an urgent case?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="corporate">Do you work with businesses?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="confidentiality">Is my information confidential?</button>
    <div class="ai-faq-answer"></div>
  </div>

  <div class="ai-faq-item">
    <button data-answer="contact">I want to talk to the office</button>
    <div class="ai-faq-answer"></div>
  </div>
</div>


      </div>
    </div>
  `;

    document.body.appendChild(chat);

    const toggleButton = document.querySelector(".ai-chat-toggle");
    const chatWindow = document.querySelector(".ai-chat-window");
    const closeButton = document.querySelector(".ai-chat-close");
    const questionButtons = document.querySelectorAll(".ai-questions button");

    const answers = {
        services: "Smith Law provides legal support in criminal defense, corporate law, civil litigation, and personal injury cases.",
        consultation: "You can book a consultation by filling out the contact form on the website, calling the office, or sending an email.",
        documents: "For the first consultation, please prepare your ID, contracts, official notices, letters, court documents, or any papers related to your case.",
        price: "The consultation price depends on the type and complexity of the legal matter. Please contact the office to receive detailed information.",
        location: "Our office is located at 123 Justice Street, Suite 500, New York, NY 10001.",
        hours: "The office is open Monday to Friday from 9:00 AM to 6:00 PM, and Saturday from 10:00 AM to 2:00 PM.",
        emergency: "For urgent legal matters, please call the office directly so your request can be reviewed as quickly as possible.",
        corporate: "Yes, Smith Law works with businesses and provides legal support for contracts, company formation, corporate governance, and disputes.",
        confidentiality: "Yes. All client information is handled with strict confidentiality and professional care.",
        contact: `
      You can contact our office directly using one of the options below:
      <div class="ai-contact-buttons">
        <a href="mailto:office@smithlaw.com">Email</a>
        <a href="https://wa.me/15551234567" target="_blank">WhatsApp</a>
        <a href="viber://chat?number=%2B15551234567">Viber</a>
      </div>
    `
    };

    toggleButton.addEventListener("click", () => {
        chatWindow.classList.toggle("active");
    });

    closeButton.addEventListener("click", () => {
        chatWindow.classList.remove("active");
    });

    questionButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const answerKey = button.dataset.answer;
            const answer = answers[answerKey];

            const faqItem = button.closest(".ai-faq-item");
            const answerContainer = faqItem.querySelector(".ai-faq-answer");
            const isOpen = faqItem.classList.contains("active");

            document.querySelectorAll(".ai-faq-item").forEach((item) => {
                item.classList.remove("active");
                item.querySelector(".ai-faq-answer").innerHTML = "";
            });

            if (!isOpen) {
                faqItem.classList.add("active");
                answerContainer.innerHTML = `
        <div class="ai-message bot-message">${answer}</div>
      `;
            }
        });
    });
}

createHeader();
createFooter();
setActiveNavLink();
createChatAssistant();