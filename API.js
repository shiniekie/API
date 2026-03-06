// Personal information to append at the beginning
const personalInfo = {
    id: 0,           
    name: "Shinie Kie Dangasi", 
    username: "shiniekie.dangasi",
    email: "shiniekie.dangasi@nmsc.edu.ph",
    address: {
        zipcode: "7029",
        geo: {
            lat: "7.71138",
            lng: "123.29415"
        }
    }
};

// Function to split full name into first and last name
function splitName(fullName) {
    const parts = fullName.trim().split(" ");
    const lastName = parts[parts.length - 1];                       // last word is last name
    const firstName = parts.slice(0, parts.length - 1).join(" ");   // all other words are first name
    return { firstName, lastName };
}

// Function to create table row
function createTableRow(user) {
    const { firstName, lastName } = splitName(user.name);
    const row = `
        <tr${user.id === personalInfo.id ? ' class="personal-info"' : ''}>
            <td>${user.id}</td>
            <td>${firstName}</td>
            <td>${lastName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.address.zipcode}</td>
            <td>${user.address.geo.lat}</td>
            <td>${user.address.geo.lng}</td>
        </tr>
    `;
    return row;
}

// Fetch users from API and populate table
async function loadUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        const tableBody = document.querySelector("#userTable tbody");

        // Prepend personal info at the top
        tableBody.innerHTML = createTableRow(personalInfo) + tableBody.innerHTML;

        // Append API users
        users.forEach(user => {
            tableBody.innerHTML += createTableRow(user);
        });

    } catch (error) {
        console.error("Error fetching users:", error);
        alert("Failed to load user data.");
    }
}

// Load users when page loads
window.addEventListener("DOMContentLoaded", loadUsers);