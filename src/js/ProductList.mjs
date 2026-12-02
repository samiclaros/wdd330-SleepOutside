import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product) {
  return `<li class="product-card">
    <a href="../product_pages/index.html?product=${product.Id}">
      <img src="${product.Images.PrimaryMedium}" alt="Image of ${product.Name}">
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.NameWithoutBrand}</h2>
      <p class="product-card__price">$${product.FinalPrice}</p>
    </a>
  </li>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
    this.products = [];
  }

  async init() {
    // Here we ask the API the tents.json elements. For week03 Samuel Claros added inside the parenthesis this.category.
    const list = await this.dataSource.getData(this.category);

    // Once I have the array, I call another function to draw the information
    this.setProducts(list);
  }

  setProducts(products) {
    this.products = [...products];
    this.renderList(this.products);
  }

  sortProducts(sortBy) {
    const sortedProducts = [...this.products];

    switch (sortBy) {
      case "price-asc":
        sortedProducts.sort(
          (a, b) => Number(a.FinalPrice) - Number(b.FinalPrice),
        );
        break;

      case "price-desc":
        sortedProducts.sort(
          (a, b) => Number(b.FinalPrice) - Number(a.FinalPrice),
        );
        break;

      case "name-asc":
        sortedProducts.sort((a, b) =>
          a.NameWithoutBrand.localeCompare(b.NameWithoutBrand),
        );
        break;

      case "name-desc":
        sortedProducts.sort((a, b) =>
          b.NameWithoutBrand.localeCompare(a.NameWithoutBrand),
        );
        break;

      default:
        break;
    }

    this.renderList(sortedProducts);
  }

  renderList(list) {
    renderListWithTemplate(productCardTemplate, this.listElement, list,  'afterbegin',
    true);
  }
}
