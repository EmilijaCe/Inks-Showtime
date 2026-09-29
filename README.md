# Inks-Showtime

### 1.1 Sistemos paskirtis

Ši platforma yra skirta visiems, kurie trokšta ugdyti savo kūrybiško rašymo įgūdžius, išbandyti save rašymo konkursuose bei viešai atskleisti savo talentą.
Šioje platformoje bus konkursų kategorijos, kurias galės laisvai kurti arba šalinti administratoriai. Tai gali būti: eilėraščiai, trumpos istorijos, laiškai, haiku ir kt. Žaidėjas (registruotas vartotojas arba svečias), pasirinkęs kategoriją, gali arba prisijungti prie toje kategorijoje esančių kambarių, arba sukurti savo kambarį, kuriame žaidėjai pagal sugalvotą temą ir teksto kategoriją parašys savo tekstus, kuriuos po to jie visi vertins.
Geriausias tekstas bus patalpinamas į bendrą tos kategorijos "laimėtojų" sąrašą, kurį galės peržiūrėti ir komentuoti visi vartotojai.
Tokioje sistemoje aktyviai dirbs administratoriai, kurie turės palaikyti tvarką ir uždrausti sukčiauti konkursuose, t.y. ryškiai kopijuoti darbą arba naudoti generatyvinį dirbtinį intelektą.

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
● Dalyvavimas kambario pokalbyje  
● Balsavimas  
● Komentaro rašymas  
● Patiktuko uždėjimas ant teksto  
● Pranešimas apie taisyklių pažeidimus administratoriams

#### Kambario vadovas (laikina rolė):

● Kambario žaidėjų limito pakeitimas  
● Teksto rašymo laiko keitimas  
● Temos sugalvojimas kiekviename konkurso etape  
● Laimėtojo nuosprendis lygybių situacijoje  
● Vadovo teisių perdavimas kitam žaidėjui  

#### Administratorius:

● Kategorijos kūrimas  
● Kategorijos šalinimas  
● Kiekvieno vartotojo teksto peržiūra kambaryje  
● Vartotojo nutildymas  
● Vartotojo šalinimas  
● Komentaro šalinimas  

### 1.3 Diegimo diagrama

Vartotojas per naršyklę ir HTTP protokolo pagalba gali pasiekti sistemą, kuri yra patalpinta linux serveryje. Nginx tarpininkauja tarp kliento ir web serverio. Pagrindiniai skaičiavimai bus atlikti .NET erdvėje. Duomenims saugoti bus naudojama MySQL duomenų bazė.

<img width="820" height="484" alt="image" src="https://github.com/user-attachments/assets/40b80a74-34ba-4a66-ba98-f8cd4834fcb8" />

### 2. Pasirinktos technologijos

Sistemos talpinimo erdvė: Linux serveris.  
Reverse Proxy serveris: Nginx.  
Kliento pusė / Front-end: Javascript kalba ir React biblioteka.  
Serverio pusė / Back-end: ASP.NET karkasas, C# kalba.  
Duomenų bazė: MySQL.  
