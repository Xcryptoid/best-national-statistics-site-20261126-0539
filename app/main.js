// StatNusa's router: six pages on hash routes, all rendered from data.js.
// The provinces page has working controls — a search box and sortable column
// headers — wired up after each render, with focus kept in the search box
// while the user types.
//
//   #/                home: indicators, growth and island charts, releases
//   #/population      population by island, age structure, top provinces
//   #/economy         growth, inflation, sectors, trade
//   #/people          health, schooling, poverty, work
//   #/provinces       searchable, sortable table of the largest provinces
//   #/about           sources and method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  about,
  economy,
  home,
  missing,
  peoplePage,
  population,
  provincesPage,
  setProvinceQuery,
  setProvinceSort,
} from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('.site-header nav a');

const pages = {
  '': home,
  population,
  economy,
  people: peoplePage,
  provinces: provincesPage,
  about,
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [])[1] || '';
  const page = pages[route] || missing;
  document.title =
    route === ''
      ? 'StatNusa — Indonesia in Numbers'
      : `${documentTitle(route)} | StatNusa`;
  app.innerHTML = page();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    if (href === `#/${route}` || (route === '' && href === '#/')) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
  wireProvinces(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function documentTitle(route) {
  return route.charAt(0).toUpperCase() + route.slice(1);
}

function wireProvinces(route) {
  if (route !== 'provinces') return;
  const input = document.getElementById('q');
  if (input) {
    input.addEventListener('input', () => {
      const start = input.selectionStart;
      setProvinceQuery(input.value);
      render();
      const again = document.getElementById('q');
      if (again) {
        again.focus();
        again.setSelectionRange(start, start);
      }
    });
  }
  app.querySelectorAll('button[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      setProvinceSort(button.getAttribute('data-sort'));
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
