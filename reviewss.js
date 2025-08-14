const endpoint = "https://script.google.com/macros/s/AKfycbx-PMnAJZgznBRwYtuqT5YnWNFsppQ4avG_REJ_jnyKs2I9jofpKMcN8S-O_6Bc9yXXvQ/exec"; // Replace with your Web App URL

async function fetchReviews() {
  try {
    const res = await fetch(endpoint + "?nocache=" + Date.now());
    const data = await res.json();
    console.log("Fetched reviews:", data);
    populateBookDropdown(data);
    return data;
  } catch (err) {
    console.error("Error fetching reviews:", err);
    return [];
  }
}

function populateBookDropdown(reviews) {
  const select = document.getElementById("bookSelector");
  const titles = [...new Set(reviews.map(r => r.title))];
  titles.forEach(title => {
    const option = document.createElement("option");
    option.value = title;
    option.textContent = title;
    select.appendChild(option);
  });
}

function displayReviews(selectedTitle) {
  fetchReviews().then(reviews => {
    const container = document.getElementById("reviews");
    container.innerHTML = "";

    const filtered = selectedTitle === "all"
      ? reviews
      : reviews.filter(r => r.title === selectedTitle);

    if (filtered.length === 0) {
      container.innerHTML = "<p>No reviews found.</p>";
      return;
    }

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    thead.innerHTML = `
      <tr>
        <th>Book Title</th>
        <th>Review</th>
        <th>Name</th>
      </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    filtered.forEach(r => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${r.title}</td>
        <td>${r.review}</td>
        <td>${r.name}</td>
      `;
      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.appendChild(table);
  });
}

// Initial load with all reviews
window.onload = () => displayReviews("all");
