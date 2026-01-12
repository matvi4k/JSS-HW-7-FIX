import {products} from '../data.js'
import makeMarkup from '../templates/task1.hbs'

const container = document.querySelector('.products-template')

const productMarkup = makeMarkup(products)
console.log(productMarkup);
container.insertAdjacentHTML('afterbegin', productMarkup)
console.log(products);