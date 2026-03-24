export class URLMap {
  static #BASE_URL = "http://localhost:6008/roles";

  static getTree(id) {
    return `${this.#BASE_URL}/tree/${id}`;
  }

  static getList(id) {
    return `${this.#BASE_URL}/list/${id}`;
  }
}
