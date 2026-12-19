let events = [];
let singleEvent = null;

const fetchEvents = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-ftb-ct-web-pt/events",
    );

    const { data } = await response.json();

    events = data;

    render();
  } catch (error) {
    console.error(error);
  }
};

const fetchSingleEvent = async (id) => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2610-ftb-ct-web-pt/events/${id}`,
    );

    const { data } = await response.json();

    singleEvent = data;
  } catch (error) {
    console.error(error);
  }
};

function eventListItem(event) {
  const $li = document.createElement("li");

  $li.innerHTML = `
    <a href="#selected" class="rName" id="${event.id}">
      ${event.name}
    </a>
  `;

  return $li;
}
function eventList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("events");

  const $events = events.map(eventListItem);

  $ul.replaceChildren(...$events);

  return $ul;
}

function selectedEvent() {
  const $div = document.createElement("div");

  if (singleEvent) {
    $div.innerHTML = `
      <h3>${singleEvent.name}</h3>
      <p><strong>Date:</strong> ${singleEvent.date}</p>
      <p><strong>Location:</strong> ${singleEvent.location}</p>
      <p><strong>Description:</strong> ${singleEvent.description}</p>
    `;
  } else {
    $div.innerHTML = `
      <p>Please select a party to learn more.</p>
    `;
  }

  return $div;
}

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Party Planner</h1>

    <main>
      <section id="allEvents">
        <h2>Parties</h2>
        <div id="eventList"></div>
      </section>

      <section id="selected">
        <h2>Party Details</h2>
        <div id="singleEvent"></div>
      </section>
    </main>
  `;

  const $eventList = $app.querySelector("#eventList");
  $eventList.replaceWith(eventList());

  const $singleEvent = $app.querySelector("#singleEvent");
  $singleEvent.replaceWith(selectedEvent());

  $app.querySelector(".events").addEventListener("click", async (event) => {
    if (event.target.classList.contains("rName")) {
      event.preventDefault();

      const id = event.target.id;

      if (singleEvent === null || id * 1 !== singleEvent.id) {
        await fetchSingleEvent(id);
      } else {
        singleEvent = null;
      }

      render();
    }
  });
}

const init = async () => {
  await fetchEvents();
};

init();
