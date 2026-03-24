export class RoleTree {
  #container;
  #urlMap;

  constructor(containerId, map) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`Container with id "${containerId}" not found.`);
    }
    this.#container = container;
    this.#urlMap = map;
  }

  async load(id) {
    try {
      const response = await fetch(this.#urlMap.getTree(id), {
        method: "GET",
        mode: "cors",
      });
      if (!response.ok) throw new Error("Roles not found");
      const data = await response.json();
      console.log(data);
      this.#render(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load role tree details");
    }
  }

  #render(roleTree) {
    this.#container.innerHTML = "";
    const ul = document.createElement("ul");
    const li = document.createElement("li");
    li.textContent = roleTree.name;
    roleTree?.children?.forEach((child) => this.#createSubtree(child, li));
    ul.appendChild(li);
    this.#container.appendChild(ul);
  }

  #createSubtree(role, parent) {
    const ul = document.createElement("ul");
    const li = document.createElement("li");
    li.textContent = role.name;
    role?.children?.forEach((child) => this.#createSubtree(child, li));
    ul.appendChild(li);
    parent.appendChild(ul);
  }
}
