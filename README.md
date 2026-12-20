# Inks-Showtime

### 1.1 Sistemos paskirtis

Ši platforma yra skirta visiems, kurie trokšta ugdyti savo kūrybiško rašymo įgūdžius, išbandyti save rašymo konkursuose bei viešai atskleisti savo talentą.
Šioje platformoje bus konkursų kategorijos, kurias galės laisvai kurti arba šalinti administratoriai. Tai gali būti: eilėraščiai, trumpos istorijos, laiškai, haiku ir kt.
Žaidėjas (registruotas vartotojas), pasirinkęs kategoriją, gali arba prisijungti prie toje kategorijoje esančių kambarių, arba sukurti savo kambarį, kuriame žaidėjai pagal sugalvotą temą ir teksto kategoriją parašys savo tekstus, kuriuos po to vertins kambario vadovas. Geriausias tekstas bus patalpinamas į bendrą tos kategorijos "laimėtojų" sąrašą, kurį galės peržiūrėti ir komentuoti visi registruoti vartotojai.
Tokioje sistemoje aktyviai dirbs administratoriai, kurie turės palaikyti tvarką ir uždrausti sukčiauti konkursuose bei vartoti įžeidžiančią kalbą. Tekstai bei komentarai, pažeidžiantys taisykles, bus šalinami.

### 1.2. Funkciniai reikalavimai

#### Svečias:

● Pagrindinio puslapio peržiūrėjimas  
● Kiekvienos kategorijos laimėtojų sąrašo peržiūrėjimas

#### Registruotas vartotojas:

● Prisijungimas prie sistemos
● Atsijungimas nuo sistemos  
● Kambario sukūrimas  
● Prisijungimas prie kambario  
● Teksto kūrimas  
● Komentaro rašymas  

#### Kambario vadovas (laikina rolė):

● Kambario žaidėjų limito pakeitimas  
● Teksto rašymo laiko keitimas  
● Temos sugalvojimas konkurse  
● Balsavimas  

#### Administratorius:

● Kategorijos kūrimas  
● Kategorijos šalinimas    
● Teksto šalinimas  
● Komentaro šalinimas  

Kiekvienos rolės vartotojai gali atlikti ne tik savo funkcijas, bet ir žemesnių rangų rolių funkcijas. Vienintelė išimtis yra kambario vadovas, kuris negali kurti savo teksto.

### 1.3 Sistemos architektūra

Vartotojas per naršyklę ir HTTPS protokolo pagalba gali pasiekti sistemą, kuri yra patalpinta Azure linux serveryje. Pagrindiniai skaičiavimai yra atliekami .NET erdvėje. Duomenims saugoti naudojama MySQL duomenų bazė, kuri patalpinta Clever Cloud MySQL serveryje ir kuri pasiekiama su TCP/IP protokolais.

<img width="1523" height="503" alt="Screenshot_20261220_230151" src="https://github.com/user-attachments/assets/2c0881d9-bbd5-4716-8a2f-4b44ae9d7297" />


### 1.4 Pasirinktos technologijos

Sistemos talpinimo erdvė: Azure linux serveris  
Kliento pusė / Front-end: Javascript kalba ir React bei Material UI bibliotekos.  
Serverio pusė / Back-end: ASP.NET karkasas, C# kalba.  
Duomenų bazė: MySQL.  
Duomenų bazės serverio tiekėjas: Clever Cloud
