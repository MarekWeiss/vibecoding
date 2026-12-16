# PLÁN: Šibenice

## 1. Cíl
Hráč hádá slovo po písmenech dotykem prstu na klávesnici na stole. Za každé špatné písmeno přibude dílek oběšence, po 6 chybách hráč prohrává, po odhalení slova vyhrává. Tlačítkem NOVA začne nová hra.

## 2. Scéna
- Nebe `#cfe8ff`, podlaha `#9ccc8a`, pár kuželů a koulí v dálce (dekorace).
- Stůl `0 0.4 -0.55` (1.4 × 0.8 × 0.5), hnědý `#8d6e63`.
- Klávesnice: 26 světlých válců (poloměr 0.035) A–Z ve 3 řadách na stole, z ≈ -0.40 až -0.58, výška 0.815.
- Tlačítko NOVA: žlutý válec `0.58 0.815 -0.45` s popiskem.
- Šibenice (hnědé kvádry) na `-1 0 -2.2`, měřítko 0.8; 6 dílků postavy (hlava, tělo, 2 ruce, 2 nohy) skrytých.
- Hádané slovo (`a-text`) na `0.7 1.7 -2`, stav hry (chyby, použitá písmena, výsledek) na `0.7 1.1 -2`.

## 3. Interakce
- **Dotkne se prstem** klávesy (na PC klik myší; v brýlích i paprsek se štípnutím): písmeno se vyzkouší a klávesa zešedne.
- **Dotkne se tlačítka NOVA:** vybere se nové slovo a vše se vynuluje.

## 4. Komponenty (`js/main.js`)
- `slovo`: drží hádané slovo a chyby, vyhodnocuje písmena a rozesílá scéně událost `stav`.
- `klavesnice`: vytvoří 26 tlačítek a při dotyku pošle `pismeno`; použitá písmena zešedne.
- `sibenice`: podle počtu chyb zobrazí dílky postavy.
- `stav-hry`: ukazuje chyby, použitá písmena a výsledek.
- `nova-hra-tlacitko`: po dotyku pošle `nova-hra`.

## 5. Kroky implementace
1. Nahradit scénu v `index.html` (stůl, tlačítko NOVA, šibenice, texty).
2. Napsat `slovo` a `klavesnice`.
3. Napsat `sibenice`, `stav-hry` a `nova-hra-tlacitko`.
4. Zkontrolovat shodu názvů komponent a událostí.

## 6. Předpoklady
- Slova z pevného seznamu v kódu, bez diakritiky (font `a-text` ji nemusí umět).
- 6 chyb, písmena A–Z bez diakritiky; klávesy jsou kvůli přesnosti dotyku větší než 0.06 m.

## 7. Mimo rozsah
- Vlastní slova, obtížnosti, skóre, zvuky, diakritika, hra více hráčů.
