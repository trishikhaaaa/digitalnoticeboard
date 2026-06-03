let allNotices = [];

// Load JSON when page loads
fetch('notices.json')
  .then(res => res.json())
  .then(data => {
    allNotices = data;
    displayNotices(data);
  })
  .catch(err => console.error("Error loading notices:", err));

// Display notices
function displayNotices(notices) {
  const container = document.getElementById("itemList");
  container.innerHTML = "";

  notices.forEach(notice => {
    const div = document.createElement("div");
    div.className = "item";
    div.setAttribute("data-category", notice.category);
    
    div.innerHTML = `
      <h3>${notice.title}</h3>
      <p>${notice.description}</p>
    `;

    container.appendChild(div);
  });
}

// Filter by category
function filterItems() {
  const filterValue = document.getElementById("filterDropdown").value;
  console.log("Selected filter:", filterValue);

  let filtered = [];

  if (filterValue === "all") {
    filtered = allNotices; // show all
  } else {
    filtered = allNotices.filter(n => n.category === filterValue);
  }

  displayNotices(filtered);
}

