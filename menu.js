   
   //hamburger menu media queries
     const menuButton = document.querySelector(".menu-toggle");
     const siteMenu = document.querySelector("#site-menu");
     menuButton.addEventListener("click", () => {
        const isOpen = siteMenu.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", isOpen);
      });

// I had to create a separate page and link it to each page before the <body> 
// since this wasn't working on the <script> section on each html page!! 