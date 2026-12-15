const $ = selector => document.querySelector(selector)
const portfolio = window.portfolio || {jobs:[]}
if (portfolio.bugLens) {
  const link = document.createElement('a')
  link.href = portfolio.bugLens
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.innerHTML = '<strong>BugLens</strong><span>An insect identification API with retrieval-based explanations.</span><b>GitHub ↗</b>'
  $('.catalog').append(link)
}
if (portfolio.photo) {
  $('#photo').src = portfolio.photo
  $('#photo').removeAttribute('srcset')
  $('#photo').removeAttribute('sizes')
  $('#photo').alt = 'Vishvas Parmar'
}
if (portfolio.jobs.length) {
  $('#experience').hidden = false
  $('[href="#experience"]').hidden = false
  for (const job of portfolio.jobs) {
    const row = document.createElement('article')
    for (const [tag, value] of [['small',job.dates],['h3',job.role],['strong',job.company],['p',job.details]]) {
      if (!value) continue
      const part = document.createElement(tag)
      part.textContent = value
      row.append(part)
    }
    $('#jobs').append(row)
  }
}
const menu = $('#menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open))
  $('nav').classList.toggle('open',open)
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  toggleMenu(open)
  if (open) $('nav a').focus()
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('nav').classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

const mobile = matchMedia('(max-width: 780px)')
mobile.addEventListener('change', () => toggleMenu(false))
document.addEventListener('focusin', event => {
  if (!$('nav').contains(event.target) && event.target !== menu) toggleMenu(false)
})

// The card owns its title, illustration, summary, stack and repository link.
// Its template holds just the extra detail used in the dialog.
const cards = Array.from(document.querySelectorAll('.projects article'))
const dialog = $('dialog')
let active = 0
let opener
function showProject(index) {
  active = index
  const card = cards[index]
  const copy = selector => card.querySelector(selector).cloneNode(true)
  $('#art').replaceChildren(copy('.cover'))
  $('#project-name').textContent = card.querySelector('.name').textContent.trim()
  const details = card.querySelector('template').content.cloneNode(true)
  const body = $('#engineering')
  body.replaceChildren(copy('.summary'), copy('.stack'))
  if (card.querySelector('[data-dialog-note]')) body.append(copy('.note'))
  body.append(details)
  $('dialog .source')?.remove()
  $('#next').before(copy('.source'))
  if (!dialog.open) dialog.showModal()
  $('#project-name').focus({preventScroll:true})
  dialog.scrollTop = 0
}
cards.forEach((card,index) => {
  for (const button of card.querySelectorAll('button')) {
    button.onclick = () => {
      opener = button
      showProject(index)
    }
  }
})
$('#next').onclick = () => showProject((active + 1) % cards.length)
dialog.onclose = () => opener?.focus({preventScroll:true})
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
$('#copy').onclick = async () => {
  const status = $('.mail small')
  try {
    await navigator.clipboard.writeText($('.mail a').href.slice(7))
    status.textContent = 'Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('.mail a').firstChild)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    status.textContent = 'Email selected. Use Copy.'
  }
  setTimeout(() => status.textContent = '',3000)
}
