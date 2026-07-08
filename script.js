document.addEventListener("DOMContentLoaded", () => {

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        const id = this.getAttribute("href");

        document.querySelector(id).scrollIntoView({
            behavior:"smooth"
        });

    });
});

const images = document.querySelectorAll("#gallery img");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        const popup=document.createElement("div");

        popup.style.position="fixed";
        popup.style.top="0";
        popup.style.left="0";
        popup.style.width="100%";
        popup.style.height="100%";
        popup.style.background="rgba(0,0,0,.9)";
        popup.style.display="flex";
        popup.style.justifyContent="center";
        popup.style.alignItems="center";
        popup.style.zIndex="9999";

        const photo=document.createElement("img");

        photo.src=img.src;
        photo.style.maxWidth="90%";
        photo.style.maxHeight="90%";
        photo.style.border="4px solid gold";
        photo.style.borderRadius="20px";

        popup.appendChild(photo);

        popup.onclick=()=>{
            popup.remove();
        }

        document.body.appendChild(popup);

    });

});

});
