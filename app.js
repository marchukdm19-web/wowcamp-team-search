function searchChild(){

    const surname = document.getElementById("surname").value;
    const name = document.getElementById("name").value;
  
    document.getElementById("result").innerHTML = `
      <h2>Тестовий результат</h2>
      <p>${surname} ${name}</p>
    `;
  }