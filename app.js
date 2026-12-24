import { cities } from './data.js';
import { calculateAffordability, describeRatio } from './calculations.js';
const $ = id => document.getElementById(id);
const currency = value => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 }).format(value);
const citySelect = $('city'), incomeInput = $('income'), rentInput = $('rent');
for (const city of cities) citySelect.add(new Option(`${city.name}, ${city.state}`, city.id));
function render() {
  const result = calculateAffordability(incomeInput.valueAsNumber, rentInput.valueAsNumber);
  $('error').textContent = result ? '' : 'Enter an income greater than zero and a rent of zero or more.';
  $('ratio').textContent = result ? `${result.ratio.toFixed(1)}%` : '—';
  $('monthly-income').textContent = result ? currency(result.monthlyIncome) : '—';
  $('after-rent').textContent = result ? currency(result.afterRent) : '—';
  $('assessment').textContent = result ? describeRatio(result.ratio) : 'Enter valid values to see your estimate.';
  $('meter-fill').style.width = result ? `${Math.min(result.ratio, 100)}%` : '0%';
}
function selectCity() { const city = cities.find(c => c.id === citySelect.value); incomeInput.value = city.income; rentInput.value = city.rent; render(); }
citySelect.addEventListener('change', selectCity);
incomeInput.addEventListener('input', render); rentInput.addEventListener('input', render);
for (const city of cities) {
  const ratio = calculateAffordability(city.income, city.rent).ratio;
  const row = document.createElement('div'); row.className = 'city-row';
  const name = document.createElement('div'); name.className = 'city-name';
  const label = document.createElement('strong'); label.textContent = city.name;
  const state = document.createElement('small'); state.textContent = city.state; name.append(label, state);
  const bar = document.createElement('div'); bar.className = 'bar'; bar.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span'); fill.style.width = `${Math.min(ratio, 100)}%`; bar.append(fill);
  const value = document.createElement('div'); value.className = 'city-value'; value.textContent = `${ratio.toFixed(1)}%`;
  row.append(name, bar, value); $('comparison').append(row);
}
selectCity();
