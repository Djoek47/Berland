/* three.js r180, MIT licence, (c) 2010-2025 three.js authors; edge-adaptive upscaling after AMD FidelityFX FSR 1, MIT licence: see THIRD_PARTY.md */
import"./chunk-SZ63UDCK.js";var r=`Alice\u2019s Adventures in Wonderland|Lewis Carroll|1865
The Wonderful Wizard of Oz|L. Frank Baum|1900
The Secret Garden|Frances Hodgson Burnett|1910
The Wind in the Willows|Kenneth Grahame|1908
A Christmas Carol|Charles Dickens|1843
Anne of Green Gables|L. M. Montgomery|1908
Sunshine Sketches of a Little Town|Stephen Leacock|1912
Maria Chapdelaine|Louis H\xE9mon|1913
The Call of the Wild|Jack London|1903
Treasure Island|Robert Louis Stevenson|1883
The Odyssey|Homer|700 BC
The Time Machine|H. G. Wells|1895
Frankenstein|Mary Shelley|1818
Dracula|Bram Stoker|1897
Wuthering Heights|Emily Bront\xEB|1847
Sense and Sensibility|Jane Austen|1811
Crime and Punishment|Fyodor Dostoevsky|1866
The Adventures of Sherlock Holmes|Arthur Conan Doyle|1892
Narrative of the Life of Frederick Douglass|Frederick Douglass|1845
The Life of Olaudah Equiano|Olaudah Equiano|1789
A Vindication of the Rights of Woman|Mary Wollstonecraft|1792
Meditations|Marcus Aurelius|about 175
Tao Te Ching|Laozi|6th century BC
The Prince|Niccol\xF2 Machiavelli|1532
The Book of Tea|Okakura Kakuz\u014D|1906
The Origin of Species|Charles Darwin|1859
Gitanjali|Rabindranath Tagore|1912
The Prophet|Kahlil Gibran|1923
Hamlet|William Shakespeare|1603
The Importance of Being Earnest|Oscar Wilde|1895
Les Enfants du capitaine Grant|Jules Verne|1868
Le Pays des fourrures|Jules Verne|1873
Les Cinq Cents Millions de la B\xE9gum|Jules Verne|1879
L\u2019\xC8ve future|Auguste de Villiers de l\u2019Isle-Adam|1886
La Peste \xE9carlate|Jack London|1912
Les Mis\xE9rables|Victor Hugo|1862
Salammb\xF4|Gustave Flaubert|1862
Albert Savarus|Honor\xE9 de Balzac|1842
La S\u0153ur du Soleil|Judith Gautier|1875
Les dieux ont soif|Anatole France|1912
Toutoune et son amour|Lucie Delarue-Mardrus|1919
La Princesse de Babylone|Voltaire|1768
Le Diable amoureux|Jacques Cazotte|1772
Le Roman de la momie|Th\xE9ophile Gautier|1858
Le Crime d\u2019Orcival|\xC9mile Gaboriau|1866
Le Neveu de Rameau|Denis Diderot|1823
Discours de la servitude volontaire|\xC9tienne de La Bo\xE9tie|1577
R\xE9flexions sur la puissance motrice du feu|Sadi Carnot|1824`.split(`
`).map(e=>e.split("|")),c=["#7b2d26","#1f4e5f","#c08a2b","#2f5d3a","#3b3561","#8a4b2a","#24566b","#6d2743","#b5651d","#355e3b"];function b(){let e=document.querySelector("#books");if(!e){e=document.createElement("dialog"),e.id="books",e.setAttribute("aria-labelledby","bk-h");let d=(a,o,i,l)=>`<h3>${l}</h3><div class="row" lang="${i}">${r.slice(a,o).map(([n,t],u)=>{let s=a+u,h=(s*7+n.length*3)%34;return`<button type="button" data-b="${s}" aria-label="${n}, ${t}" style="--c:${c[(s*3+n.length)%c.length]};--h:${206+h}px;--w:${34+(n.length+s)%14}px"><span>${n}</span></button>`}).join("")}</div>`;e.innerHTML=`<button class="x" type="button" data-close aria-label="Close">\xD7</button><h2 id="bk-h">${r.length} free books, chosen for the shelves</h2><p class="now" aria-live="polite">Tap a book.</p>${d(0,30,"en","English")}${d(30,r.length,"fr","Fran\xE7ais")}`,e.addEventListener("click",a=>{if(a.target===e||a.target.closest("[data-close]"))return e.close();let o=a.target.closest("[data-b]");if(!o)return;for(let u of e.querySelectorAll(".on"))u.classList.remove("on");o.classList.add("on");let[i,l,n]=r[o.dataset.b],t=e.querySelector(".now");t.innerHTML="<b></b><span></span>",t.firstChild.textContent=i,t.lastChild.textContent=`${l}, ${n}`}),document.body.append(e);for(let a of["popstate","hashchange"])addEventListener(a,()=>e.close())}e.showModal()}export{b as books};
