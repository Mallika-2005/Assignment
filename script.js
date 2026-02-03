
function greetUser() {
      const name = document.getElementById("nameInput").value;
      document.getElementById("greeting").innerText = "Hello, " + name;
 }

 function changeColor(box) {
      const color = box.innerText.toLowerCase();
      box.style.backgroundColor = color;
 }
  