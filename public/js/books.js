// The Library's chosen books: free to read for everyone. Title, writer, year. The first thirty are in English, the rest in French.
const B = `Alice’s Adventures in Wonderland|Lewis Carroll|1865
The Wonderful Wizard of Oz|L. Frank Baum|1900
The Secret Garden|Frances Hodgson Burnett|1910
The Wind in the Willows|Kenneth Grahame|1908
A Christmas Carol|Charles Dickens|1843
Anne of Green Gables|L. M. Montgomery|1908
Sunshine Sketches of a Little Town|Stephen Leacock|1912
Maria Chapdelaine|Louis Hémon|1913
The Call of the Wild|Jack London|1903
Treasure Island|Robert Louis Stevenson|1883
The Odyssey|Homer|700 BC
The Time Machine|H. G. Wells|1895
Frankenstein|Mary Shelley|1818
Dracula|Bram Stoker|1897
Wuthering Heights|Emily Brontë|1847
Sense and Sensibility|Jane Austen|1811
Crime and Punishment|Fyodor Dostoevsky|1866
The Adventures of Sherlock Holmes|Arthur Conan Doyle|1892
Narrative of the Life of Frederick Douglass|Frederick Douglass|1845
The Life of Olaudah Equiano|Olaudah Equiano|1789
A Vindication of the Rights of Woman|Mary Wollstonecraft|1792
Meditations|Marcus Aurelius|about 175
Tao Te Ching|Laozi|6th century BC
The Prince|Niccolò Machiavelli|1532
The Book of Tea|Okakura Kakuzō|1906
The Origin of Species|Charles Darwin|1859
Gitanjali|Rabindranath Tagore|1912
The Prophet|Kahlil Gibran|1923
Hamlet|William Shakespeare|1603
The Importance of Being Earnest|Oscar Wilde|1895
Les Enfants du capitaine Grant|Jules Verne|1868
Le Pays des fourrures|Jules Verne|1873
Les Cinq Cents Millions de la Bégum|Jules Verne|1879
L’Ève future|Auguste de Villiers de l’Isle-Adam|1886
La Peste écarlate|Jack London|1912
Les Misérables|Victor Hugo|1862
Salammbô|Gustave Flaubert|1862
Albert Savarus|Honoré de Balzac|1842
La Sœur du Soleil|Judith Gautier|1875
Les dieux ont soif|Anatole France|1912
Toutoune et son amour|Lucie Delarue-Mardrus|1919
La Princesse de Babylone|Voltaire|1768
Le Diable amoureux|Jacques Cazotte|1772
Le Roman de la momie|Théophile Gautier|1858
Le Crime d’Orcival|Émile Gaboriau|1866
Le Neveu de Rameau|Denis Diderot|1823
Discours de la servitude volontaire|Étienne de La Boétie|1577
Réflexions sur la puissance motrice du feu|Sadi Carnot|1824`.split('\n').map(l => l.split('|'))
const INK = ['#7b2d26', '#1f4e5f', '#c08a2b', '#2f5d3a', '#3b3561', '#8a4b2a', '#24566b', '#6d2743', '#b5651d', '#355e3b']
export function books() {
  let d = document.querySelector('#books')
  if (!d) {
    d = document.createElement('dialog'); d.id = 'books'; d.setAttribute('aria-labelledby', 'bk-h')
    const row = (from, to, lang, name) => `<h3>${name}</h3><div class="row" lang="${lang}">${B.slice(from, to).map(([t, w], i) => { const n = from + i, h = (n * 7 + t.length * 3) % 34; return `<button type="button" data-b="${n}" aria-label="${t}, ${w}" style="--c:${INK[(n * 3 + t.length) % INK.length]};--h:${206 + h}px;--w:${34 + (t.length + n) % 14}px"><span>${t}</span></button>` }).join('')}</div>`
    d.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><h2 id="bk-h">${B.length} free books, chosen for the shelves</h2><p class="now" aria-live="polite">Tap a book.</p>${row(0, 30, 'en', 'English')}${row(30, B.length, 'fr', 'Français')}`
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('[data-close]')) return d.close()
      const b = e.target.closest('[data-b]'); if (!b) return
      for (const o of d.querySelectorAll('.on')) o.classList.remove('on')
      b.classList.add('on'); const [t, w, y] = B[b.dataset.b], p = d.querySelector('.now'); p.innerHTML = '<b></b><span></span>'; p.firstChild.textContent = t; p.lastChild.textContent = `${w}, ${y}`
    })
    document.body.append(d); for (const k of ['popstate', 'hashchange']) addEventListener(k, () => d.close())
  }
  d.showModal()
}
