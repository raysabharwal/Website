for (const service of document.querySelectorAll("#services details")) {
  service.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && service.open) {
      service.open = false;
      service.querySelector("summary").focus();
    }
  });
}
