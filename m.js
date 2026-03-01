
function check() {


  let login = document.getElementById("login").value;
  let loginRegex = /^[a-zA-Z][a-zA-Z0-9]{3,11}$/;

  if (loginRegex.test(login)) {
    alert("Логин правильный");
  } else {
    alert("Ошибка в логине");
  }


  
  let phone = document.getElementById("phone").value;

  phone = phone.replace(/\D/g, "");


  if (!phone.startsWith("996")) {
    phone = phone.replace(/^\d+/, "996");
  }

  alert("Телефон: +" + phone);


  let text = document.getElementById("text").value;
  let emailRegex = /[a-zA-Z0-9._]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,4}/;

  let result = text.match(emailRegex);

  if (result) {
    alert("Найден email: " + result[0]);
  } else {
    alert("Почта не найдена");
  }

}
