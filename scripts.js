const eventList = document.getElementById("event-list");
events.forEach(e => {
  const li = document.createElement("li");
  li.textContent = `${e.date}: ${e.title}`;
  eventList.appendChild(li);
});

const tbody = document.getElementById("standings-body");
[...players]
  .sort((a, b) => b.rating - a.rating)
  .forEach((p, i) => {
    const tr = document.createElement("tr");
    [i + 1, p.name, p.rating, p.wins, p.draws, p.losses].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
