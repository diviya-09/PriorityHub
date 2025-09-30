// let wishlist = [];
// let editItemId = null;

// // Ask permission for notifications
// if (Notification.permission !== 'granted') {
//   Notification.requestPermission();
// }

// const form = document.getElementById("wishlistForm");
// const tableBody = document.getElementById("wishlistTableBody");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   const title = document.getElementById("itemTitle").value;
//   const link = document.getElementById("itemLink").value;
//   const priority = document.getElementById("itemPriority").value;
//   const reminder = document.getElementById("itemReminder").value;

//   if (editItemId) {
//     // Update existing item
//     wishlist = wishlist.map(item =>
//       item.id === editItemId
//         ? { ...item, title, link, priority, reminder, notified: false }
//         : item
//     );
//     editItemId = null;
//     showToast("✅ Item updated!");
//   } else {
//     // Add new item
//     const item = {
//       id: Date.now(),
//       title,
//       link,
//       priority,
//       reminder,
//       notified: false,
//     };
//     wishlist.push(item);
//     showToast("🎉 Item added to wishlist!");
//   }

//   form.reset();
//   renderTable();
// });

// function renderTable() {
//   tableBody.innerHTML = '';
//   wishlist.forEach(item => {
//     const row = document.createElement("tr");
//     row.classList.add("fade-in");

//     row.innerHTML = `
//       <td>${item.title}</td>
//       <td>${getPriorityBadge(item.priority)}</td>
//       <td>${item.reminder ? new Date(item.reminder).toLocaleString() : '—'}</td>
//       <td>${item.link ? `<a href="${item.link}" target="_blank" class="btn btn-sm btn-outline-primary">View</a>` : '—'}</td>
//       <td>
//         <button class="btn btn-sm btn-warning me-2" onclick="editItem(${item.id})">✏️ Edit</button>
//         <button class="btn btn-sm btn-danger" onclick="deleteItem(${item.id})">🗑️ Delete</button>
//       </td>
//     `;

//     tableBody.appendChild(row);
//   });
// }

// function deleteItem(id) {
//   wishlist = wishlist.filter(item => item.id !== id);
//   renderTable();
//   showToast("🗑️ Item deleted.");
// }

// function editItem(id) {
//   const item = wishlist.find(i => i.id === id);
//   if (!item) return;

//   document.getElementById("itemTitle").value = item.title;
//   document.getElementById("itemLink").value = item.link;
//   document.getElementById("itemPriority").value = item.priority;
//   document.getElementById("itemReminder").value = item.reminder;
//   editItemId = id;
//   window.scrollTo({ top: 0, behavior: "smooth" });
// }

// function getPriorityBadge(priority) {
//   const color = {
//     High: "danger",
//     Medium: "warning",
//     Low: "success"
//   }[priority] || "secondary";
//   return `<span class="badge bg-${color}">${priority}</span>`;
// }

// // Show system notification
// function showNotification(title) {
//   if (Notification.permission === 'granted') {
//     new Notification("🎁 Wishlist Reminder", {
//       body: `Don't forget: ${title}`,
//       icon: "https://cdn-icons-png.flaticon.com/512/876/876019.png"
//     });
//   }
// }

// // Check reminders every 60 seconds
// setInterval(() => {
//   const now = new Date();
//   wishlist.forEach(item => {
//     if (item.reminder && !item.notified) {
//       const reminderTime = new Date(item.reminder);
//       if (reminderTime <= now) {
//         showNotification(item.title);
//         item.notified = true;
//       }
//     }
//   });
// }, 60000);

// // Show toast
// function showToast(message) {
//   const toastEl = document.getElementById('liveToast');
//   toastEl.querySelector(".toast-body").textContent = message;
//   const toast = new bootstrap.Toast(toastEl);
//   toast.show();
// }




// Pre-filled Wishlist Data
let wishlist = [
  {
    title: "iPhone 15 Pro",
    link: "https://www.apple.com/in/iphone-15-pro/",
    priority: "High"
  },
  {
    title: "MacBook Air M2",
    link: "https://www.apple.com/in/macbook-air/",
    priority: "High"
  },
  {
    title: "Noise Smart Watch",
    link: "https://www.flipkart.com/noise-smart-watch",
    priority: "Medium"
  },
  {
    title: "Trip to Goa",
    link: "https://www.slideshare.net/slideshow/goa-ppt-42333811/42333811?utm_source=chatgpt.com",
    priority: "Low"
  },
  {
    title: "The Alchemist Book",
    link: "https://www.amazon.in/Alchemist-Paulo-Coelho/dp/8172234988/",
    priority: "Low"
  }
];

let editIndex = -1;

const form = document.getElementById("wishlistForm");
const tableBody = document.getElementById("wishlistTableBody");

// Handle form submission (add or edit item)
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("itemTitle").value;
  const link = document.getElementById("itemLink").value;
  const priority = document.getElementById("itemPriority").value;

  if (editIndex === -1) {
    wishlist.push({ title, link, priority });
  } else {
    wishlist[editIndex] = { title, link, priority };
    editIndex = -1;
  }

  form.reset();
  renderTable();
});

// Display wishlist in the table
function renderTable() {
  tableBody.innerHTML = "";
  wishlist.forEach((item, index) => {
    const row = `
      <tr>
        <td>${item.title}</td>
        <td><span class="badge bg-${getPriorityColor(item.priority)}">${item.priority}</span></td>
        <td>${item.link ? <a href="${item.link}" target="_blank">View</a> : '-'}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="editItem(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteItem(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Load item data into form for editing
function editItem(index) {
  const item = wishlist[index];
  document.getElementById("itemTitle").value = item.title;
  document.getElementById("itemLink").value = item.link;
  document.getElementById("itemPriority").value = item.priority;
  editIndex = index;
}

// Delete an item from the list
function deleteItem(index) {
  if (confirm("Are you sure you want to delete this item?")) {
    wishlist.splice(index, 1);
    renderTable();
  }
}

// Map priority to Bootstrap badge colors
function getPriorityColor(priority) {
  switch (priority) {
    case "High":
      return "danger";
    case "Low":
      return "success";
    default:
      return "secondary";
  }
}

// Load the initial wishlist
renderTable();
