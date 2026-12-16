# PLÁN: Třídění kuliček

## 1. Cíl
Hráč stojí u stolu a rukama třídí tři barevné kuličky do misek stejné barvy. Počítadlo ukazuje, kolik jich už je správně, a po všech třech se objeví „Hotovo!". Tlačítkem na stole lze hru začít znovu.

## 2. Scéna
- Nebe a podlaha zůstávají ze šablony; nebe změnit na jemnou pastelovou (`#cfe8ff`), podlaha `#9ccc8a`.
- Stůl (už ve šabloně): střed `0 0.4 -0.55`, rozměr 1 × 0.8 × 0.4, hnědý `#8d6e63`; deska je ve výšce 0.8 m.
- 3 kuličky (`a-sphere`, poloměr 0.045, `grabbable`): červená `#e74c3c` na `-0.25 0.87 -0.45`, modrá `#3498db` na `0 0.87 -0.45`, zelená `#2ecc71` na `0.25 0.87 -0.45`.
- 3 misky (`a-cylinder`, poloměr 0.09, výška 0.04, barva odpovídá kuličce) na zadním okraji stolu, v jiném pořadí než kuličky: zelená `-0.25 0.82 -0.66`, červená `0 0.82 -0.66`, modrá `0.25 0.82 -0.66`.
- Tlačítko „Znovu" (`tlacitko`, žlutý válec `#f1c40f`, poloměr 0.06) na `0.38 0.835 -0.45` s tmavým podstavcem pod ním.
- Text s počítadlem (`a-text`, `width: 3`, tmavý) na `0 1.5 -1.5`: „Správně: 0 / 3".
- Dekorace 2–4 m daleko: několik zelených kuželů (stromky) a bílých koulí (oblaka) kolem, např. `-3 1 -4`, `3 1 -3`, `0 3 -5`.

## 3. Interakce
- **Chytí rukou:** hráč chytí kuličku (štípnutí na ní) a přenese ji k misce.
- **Pustí kuličku:** je-li do 0,12 m od misky *stejné barvy*, přisedne doprostřed misky a skóre vzroste. Jinak zůstane viset tam, kde ji pustil.
- **Dotkne se prstem / paprskem:** tlačítko „Znovu" vrátí kuličky na výchozí místa a vynuluje skóre.
- Na PC se chytání zkoušet nedá; jde jen klik na tlačítko (a čtení scény).

## 4. Komponenty (`js/main.js`)
- `kulicka`: na kuličce hlídá `pusteno`/`uchopeno`, zjistí vzdálenost k misce své barvy a při zásahu ji přichytí do misky a vyšle scéně událost `ulozeno` (při vyndání `vyndano`).
- `pocitadlo`: na `a-text` poslouchá `ulozeno`/`vyndano`/`znovu`, drží počet správných kuliček a přepisuje text (po 3 „Hotovo!").
- `znovu-tlacitko`: na tlačítku po události `dotyk` vrátí všechny kuličky na uložené výchozí polohy a pošle scéně událost `znovu`.

## 5. Kroky implementace
1. V `index.html` (sekce SCÉNA) nahradit ukázku: upravit nebe/podlahu, přidat kuličky, misky, tlačítko, text a dekorace.
2. V `js/main.js` smazat ukázkovou komponentu `zmen-barvu` a napsat `kulicka`.
3. Napsat `pocitadlo` a přidat ho na `a-text`.
4. Napsat `znovu-tlacitko` a přidat ho na tlačítko (s `tlacitko="hloubka: 0.015"`).
5. Propojit atributy v HTML (misky mají `id`, kuličky na ně odkazují přes selektor).
6. Zkontrolovat pravidla: jen primitiva, žádná další světla, texty `width` ≥ 2, komentáře česky, `interakce.js` nedotčen.

## 6. Předpoklady
- Zadání bylo prázdné, zvolil jsem nejjednodušší nápad: třídění kuliček do misek, bez časomíry.
- Hra je v klidné pastelové náladě, bez zvuků a bez vlastních modelů.
- Vzdálenost „zásahu" 0,12 m a pořadí misek jsou moje volba.
- Kulička přichycená v misce zůstává `grabbable`; když ji hráč vyndá, skóre klesne.
- Puštěná kulička mimo misku zůstane viset (žádná gravitace, dle pravidel projektu).

## 7. Mimo rozsah
- Časomíra, nejlepší skóre, více úrovní nebo náhodné pořadí.
- Zvuky, částicové efekty, animace při správném zásahu.
- Gravitace a odrážení kuliček.
- Vlastní 3D modely a textury.
