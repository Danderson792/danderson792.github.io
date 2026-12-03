function changeTextSize(value) {
  document.documentElement.style.fontSize = value + "%";
  document.getElementById("text-size-value").textContent = value + "%";
}

function openPhoto(button) {

    var photo = button.querySelector("img");

    var caption = button.parentElement.querySelector(".card-text");

    var focusedPhoto = document.getElementById("focused-photo");

    focusedPhoto.src = photo.src;
    focusedPhoto.alt = photo.alt;

    document.getElementById("photo-description").textContent =
        caption.textContent;

    var modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("photo-dialog")
    );

    modal.show(button);

    document.getElementById("photo-dialog").addEventListener(
        "hidden.bs.modal",
        function () {
            button.focus();
        },
        { once: true }
    );
}



function navigatePage(){
  window.location.href = "about.html";  
}
