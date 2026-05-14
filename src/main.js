
import './style.css'

const app = document.getElementById("app")

// función para consultar la API
async function getCharacters() {
  try {
    const response = await fetch(
      "https://rickandmortyapi.com/api/character/[1,2,3,4,5,6,7,8,9,10]"
    )

    const data =  await response.json()

    // contenedor de las cards
    app.innerHTML = `
      <section id="cards" class="w-full min-h-screen flex flex-wrap justify-center items-center gap-6 p-10">
      </section>
    `
    const cardsContainer = document.getElementById("cards")

    // recorrer personajes
    data.forEach((character) => {
      cardsContainer.innerHTML += `
        <section
          class="flex flex-col rounded-xl overflow-hidden shadow-lg shadow-black/40 bg-zinc-900 text-white w-80 hover:scale-105 transition-transform duration-300"
        >
          <figure class="w-full h-72 overflow-hidden">
            <img
              class="w-full h-full object-cover"
              src="${character.image}"
              alt="${character.name}"
            />
          </figure>

          <div class="p-5 flex flex-col gap-2">
            <h2 class="text-2xl font-bold">
              ${character.name}
            </h2>

            <p class="text-sm">
              <span class="font-semibold text-green-400">Status:</span>
              ${character.status}
            </p>

            <p class="text-sm">
              <span class="font-semibold text-blue-400">Species:</span>
              ${character.species}
            </p>

            <p class="text-sm">
              <span class="font-semibold text-pink-400">Gender:</span>
              ${character.gender}
            </p>

            <p class="text-sm">
              <span class="font-semibold text-yellow-400">Type:</span>
              ${character.type ? character.type : "Unknown"}
            </p>
          </div>
        </section>
      `
    })
    
  } catch (error) {
    console.log("Error:", error)
  }
}

// ejecutar función
getCharacters()