import { RoleTree } from "./RoleTree.js";
import { URLMap } from "./UrlMap.js";

//Fetch roles
async function getRolesAsList(id) {
  try {
    const response = await fetch(URLMap.getList(id), {
      method: "GET",
      mode: "cors",
    });
    if (!response.ok) throw new Error("Roles not found");
    const data = await response.json();
    renderRoles(data);
  } catch (err) {
    console.error(err);
    alert("Failed to load product details");
  }
}
// Function to render the role list
function renderRoles(roles) {
  const container = document.getElementById("roleList");
  container.innerHTML = "";

  roles.forEach((role) => {
    const a = document.createElement("a");
    a.textContent = role.name;
    a.href = "#";
    a.addEventListener("click", (e) => {
      e.preventDefault();
      fetchProductDetails(role.id);
    });
    container.appendChild(a);
  });
}

// Initialize page
getRolesAsList(1);
const roleTree = new RoleTree("treeRoot", URLMap);
roleTree.load(1);
