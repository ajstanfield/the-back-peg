(function () {
    const images = [
      {
        src: "./img/hero.jpg",
        name: "Photographer Name",
        handle: "photohandle"
      },
      {
        src: "./img/hero2.jpg",
        name: "Another Name",
        handle: "anotherhandle"
      },
      {
        src: "./img/hero3.jpg",
        name: "Field Sports Photo",
        handle: "fieldhandle"
      }
    ];
  
    if (!images.length) return;
  
    const choice = images[Math.floor(Math.random() * images.length)];
  
    const imgEl = document.getElementById("hero-img");
    const nameEl = document.getElementById("photo-name");
    const handleEl = document.getElementById("photo-handle");
  
    if (!imgEl || !nameEl || !handleEl) return;
  
    nameEl.textContent = choice.name;
    handleEl.textContent = `@${choice.handle}`;
    handleEl.href = `https://instagram.com/${choice.handle}`;
  
    imgEl.classList.remove("is-loaded");
  
    const preload = new Image();
    preload.src = choice.src;
  
    preload.onload = () => {
      imgEl.src = choice.src;
      imgEl.alt = `Photograph by ${choice.name}`;
      imgEl.classList.add("is-loaded");
    };
  })();
  