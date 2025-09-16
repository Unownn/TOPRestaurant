import "./styles.css";
import bidosImg from "./bidos.png";

function loadPage() {
  const content = document.getElementById("content");

  // Attach event listeners to existing buttons
  document.querySelectorAll("header button").forEach(button => {
    button.addEventListener("click", () => {
      switch (button.textContent){
        case "HOME":
            loadHome();
            break;
        case "MENU":
            loadMenu();
            break;
        case "ABOUT":
            loadAbout();
            break;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", loadPage);

const footer = document.getElementById("foot");

const footerContent = [
  { text: "Contact Us", class: "footer-left", href: "mailto:contact@bidus.no" },
  { text: "© Bidus AS", class: "footer-center" },
  { text: "Address 1<br>0000 Oslo<br>Norge", class: "footer-right" }
];

const foodcontent = [
  { text: "Bidus 1 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 2 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 3 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 4 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 5 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 6 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 7 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 8 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 9 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 10 - 200 NOK", class: "menuTable", image: bidosImg },
  { text: "Bidus 11 - 200 NOK", class: "menuTable", image: bidosImg }
];

footerContent.forEach(item => {
  const div = document.createElement("div");
  div.className = item.class;

  if (item.href) {
    const link = document.createElement("a");
    link.href = item.href;
    link.innerHTML = item.text;
    div.appendChild(link);
  } else {
    div.innerHTML = item.text;
  }

  footer.appendChild(div);
});

loadHome();

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (window.scrollY < lastScrollY) {
    // scrolling down → hide footer
    footer.classList.add("hidden");
  } else {
    // scrolling up → show footer
    footer.classList.remove("hidden");
  }
  lastScrollY = window.scrollY;
});

function loadHome() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const div = createDivWText(`
    <div class="box">
      <h2>Welcome to Bidus</h2>
      <p>Our restaurant serves the finest fusion dishes in Oslo. Check out our menu!</p>
    </div>
  `);

    content.appendChild(div);
}

function loadMenu() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const intro = createDivWText(`
    <div class="box">
      <h2>Menu</h2>
      <p>Our dishes change seasonally — fresh, bold, and delicious.</p>
    </div>
  `);
  content.appendChild(intro);

  // Grid container for menu items
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  content.appendChild(grid);

  foodcontent.forEach(item => {
    const div = document.createElement("div");
    div.className = item.class;
    div.innerHTML = `
      <p>${item.text}</p>
      <img src="${item.image}" alt="${item.text}">
    `;
    grid.appendChild(div);
  });
}

function loadAbout() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const div1 = createDivWText(`
    <div class="box">
      <h2>About Us</h2>
      <p>Founded in 2024 by Tom, we believe in quality, community, and creativity.</p>
    </div>
  `);

    const div2 = createDivWText(`
    <div class="box">
      <h2>Want to contact us?</h2>
      <p>You're always welcome to send us an email or call.</p>
      <p>contact@bidus.no - +47 00 00 00 00</p>
      <p>We're located at:</p>
      <p>Address 1<br>0000 Oslo<br>Norge</p>
    </div>
  `);

  content.appendChild(div1);
  content.appendChild(div2);
}

function createDivWText(divText) {
    let content = document.createElement("div");
    content.innerHTML = divText;
    return content;
}