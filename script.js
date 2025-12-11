const APY_URL =
  "https://6893186bc49d24bce8696873.mockapi.io/champions/champions";

const championsList = document.getElementById("championsList");

async function loadChampions() {
  try {
    const res = await fetch(APY_URL);
    if (!res.ok) {
      throw new Error(`Ошибка HTTP: ${res.status}`);
    }
    const champs = await res.json();
    let html = "";
    champs.forEach((champ) => {
      html += `
        <div class="champion-card">
          <p><strong>Datum: </strong> ${champ.yearsOfChampions}</p>
          <p><strong>Name:</strong> ${champ.name}</p>
          <img src="${champ.photoUrl}" alt="Champion"/>  
        </div>
      `;
    });
    championsList.innerHTML = html;
  } catch (error) {
    championsList.innerHTML = `<p style="color:red">Ошибка загрузки данных: ${error.message}</p>`;
  }
}

loadChampions();