const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
  menu.addEventListener('click', () => {
    const opened = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
  });
}
const search = document.querySelector('#author-search');
const authors = [...document.querySelectorAll('.author-card')];
const count = document.querySelector('#search-count');
const empty = document.querySelector('#no-results');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function filterAuthors() {
  const query = normalize(search.value.trim());
  let visible = 0;
  authors.forEach(author => {
    const match = normalize(author.textContent).includes(query);
    author.hidden = !match;
    if (match) visible++;
  });
  count.textContent = visible === 1 ? '1 autor encontrado' : visible + ' autores encontrados';
  empty.hidden = visible !== 0;
}
if (search && count && empty) {
  search.addEventListener('input', filterAuthors);
  filterAuthors();
}
