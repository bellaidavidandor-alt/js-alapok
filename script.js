// // console.log("Sikeres összekötés ✅");

// // // alapvető operátorok
// // const now = 2026;
// // const eletkorDavid = now - 2009
// // const eletkorTalaber =now - 2009

// // console.log(eletkorDavid)
// // console.log(eletkorTalaber)
// // console.log(eletkorDavid * 2, eletkorTalaber / 10, 2**3)

// // const vezeteknev = "Bellai"
// // const keresztnev = "Talabér"
// // console.log(vezeteknev + keresztnev)
// // console.log(vezeteknev + " " + keresztnev)

// // let x = 10 + 5;

// // // x = x + 10

// // x += 10;
// // x*=4

// // x++;
// // x--;
// // console.log(x)

// // console.log(eletkorDavid >= eletkorTalaber)

// // const keresztnev = "Balázs";
// // const foglalkozásSzeretne = "Kezdő programozó";

// // const foglalkozasjelenleg = "Kezdő kábeldugdosó";
// // const SzuletesiEv = 2009;
// // const ev = 2026;

// // const balazs =
// //   keresztnev +
// //   " Vagyok, " +
// //   (ev - SzuletesiEv) +
// //   " éves " +
// //   foglalkozásSzeretne +
// //   " szeretnek lenni!";
// // console.log(balazs)

// // const bekertev = "1991";
// // console.log(bekertev + 18);

// // const SzuletesiEv = Number(bekertev);
// // console.log(SzuletesiEv + 18);

// // console.log(Number("Talabér"));
// // console.log(typeof SzuletesiEv);

// // console.log("Én " + 23 + " éves vagyok");

// // console.log("23" - "10" - 3);
// // console.log("Talabér"-"Olivér")

// // console.log("23" * "2");
// // console.log("24" / "2");

// // console.log(Boolean(1));
// // console.log(Boolean(undefined));
// // console.log(Boolean({}));
// // console.log(Boolean(""));
// // console.log(Boolean(Number("Talabér")));

// // const kor = 18;

// // if (kor === 18) {
// //   console.log("Most lettél nagykorú");
// // }

// // console.log(18===18)
// // console.log(18==18)
// // console.log(18==="18")
// // console.log(18=="18")

// const kedvenc = prompt("Mi a kedvenc számod?");
// console.log(kedvenc, typeof kedvenc);

//     if (kedvenc ===23) {
//     console.log("A 23 egy nagyszerű szám!")
//     };

//     else if (kedvenc === 7) {
//     console.log("A 7 is egy nagyszerű szám!")
//     };
//     else if (kedvenc === 9) {
//     console.log("A 9 is egy nagyszerű szám!")
//     };

// const age = 16;
// const a = age >= 20;
// const b = age < 30;

// console.log(a);
// console.log(b);

// logikai operátorok :)

// console.log(!a);
// console.log(a && b );
// console.log(a || b );
// console.log(!a && b );
// console.log(a && !b );

// const hasDriversLicense = true;
// const hasGoodVision = true;
// const isTired = false;
// const shouldDrive = hasDriversLicense && hasGoodVision && !isTired;

// if (shouldDrive) {
//   console.log("A sofőr képes vezetni");
// } else {
//   console.log("nem vezethet");
// }

// const day = "hétfő";

// switch (day) {
//   case "hétfő":
//     console.log("kezdődik a hét dupla tj óra");
//     break;
//   case "kedd":
//     console.log("dupla adatbázis óra");
//     break;
//   case "szerda":
//     console.log("dupla magyar óra");
//     break;
//   case "csütörtök":
//     console.log("dupla back-end óra");
//     break;
//   case "péntek":
//     console.log("dupla tesztelés óra");
//     break;
//   case "szombat":
//     console.log("dupla pihenés óra");
//     break;
//   case "vasárnap":
//     console.log("dupla tervezés óra");
//     break;
//   default:
//     console.log("Érvénytelen nap");
// }


// const age = 23;

// age >= 18 ? console.log("Nagykorú vagy") : console.log("Kiskorú vagy");
// const drink = age >= 18 ? "sör" : "üdítő";

// console.log(drink);

// let hasDriversLicense = false;
// const passTest = igaz;

// if (passTest) {
//    hasDriversLicense = true;
// }

// if (hasDriversLicense) {
//     console.log("vezethetek");
// }

// const interface = "HangKártya";
// const private = 23;


// function logger() {
//     console.log("a nevem talabér");
//  }
 
//  logger();
//  logger();
//  logger();



// function fruitProcessor(apples, oranges) {
//     // console.log(apples, oranges)
//     const juice = `Gyümölcslé ${apples} alma és ${oranges} narancs felhasználásával készült.`;
//     return juice;
// }

// fruitProcessor(5, 0);

// const appleJuice = fruitProcessor(5, 0);

// const appleOrangeJuice = fruitProcessor(2, 4);
// console.log(appleJuice);


// console.log(calcAge1(2009))



// function calcAge1(birthYear) {
//     const age = 2026 - birthYear;
//     return age;
// }

// const age1 = calcAge1(1999);
// console.log(age1);

// const calcAge2 = function (birthYear) {
//       return 2026 - birthYear;
//   }

// const age2 = calcAge2(1999);
// console.log(age2);


// const calcAge3 = birthYear => 2026 - birthYear;

// const age3 = calcAge3(1999);
// console.log(age3);


// const yearUntilRetirement = birthYear =>{
//   const age = 2026 - birthYear;
//   const retirement = 65 - age;
//   return retirement;
// } 

// console.log(yearUntilRetirement(2009));

// const yearUntilRetirement = (birthYear, firstName) => {
//   const age = 2026 - birthYear;
//   const retirement = 65 - age;
//   return `${firstName} ${retirement} év van hátra a nyugdíjig`;
// }

// console.log('' + yearUntilRetirement(2009, 'Talabér-nek'));
// function multiplyByFour(fruit){
    
//         return fruit * 4;
// }


// function fruitProcessor(apples, oranges) {
//     const applePieces = multiplyByFour(apples);
//     const orangePieces = multiplyByFour(oranges);
//     const juice = `Gyümölcslé ${applePieces} alma darabbol és ${orangePieces} narancs darabbol felhasználásával készült.`;
//   return juice;
// }
// console.log(fruitProcessor(2, 3));



// const calcAge = function (birthYear) {
//     return 2026 - birthYear;
// }

// const yearsUntilRetirement = function (birthYear, firstName) {
    
//         const age = calcAge(birthYear);
//         const retirement = 65 - age;
    
//         if (retirement > 0) {
//             console.log(`${firstName} ${retirement} év van hátra a nyugdíjig`);
//             return retirement;
//         } else {
//             console.log(`${firstName} már nyugdíjas!`);
//             return -1;
//         }
//     }

//     console.log(yearsUntilRetirement(2009, 'Talabér'));
//     console.log(yearsUntilRetirement(1968, 'Bazsi'));
//     console.log(yearsUntilRetirement(1985, 'david'));


// const friends= ['Talabér', 'Bazsi', 'David','martin','tanár úr'];
// console.log(friends);
// console.log(friends[2]);
// console.log(friends.length);
// console.log(friends[friends.length -1]);

// friends[2] = 'Olivér';
// console.log(friends);


// const firstName = 'János';
// const janos = [firstName, 'Kovács', 1991,"KábelDugdosó", friends];

// console.log(janos[janos.length -1].length);

// const calcAge = function (birthYear) {
//     return 2026 - birthYear;
// }

// const years = [1987, 1967, 2009 , 2011 , 2020 , 2027]

// console.log(calcAge(years));
// console.log(calcAge(years[1]));
// console.log(calcAge(years[years.length - 1]));

// const friends= ['Talabér', 'Tekla', 'Tóbiás'];
// console.log(friends);
// console.log(friends.length);

// const NewLenght = friends.push("Martin");
// console.log(friends);
// console.log(NewLenght);
// const NewLenght2 = friends.unshift("Zsombor");
// console.log(friends);
// console.log(friends.length);

// const popped = friends.pop();
// console.log(popped);
// console.log(friends);

// const shifted = friends.shift();
// console.log(shifted);
// console.log(friends);

// console.log(friends.indexOf("Dávid"));
// console.log(friends.indexOf("Tóbiás"));

// console.log(friends.includes("Dávid"));
// console.log(friends.includes("Tóbiás"));

// if (friends.includes("Tóbiás")) {
//     console.log("Tóbiás a barátok között van.");
//     console.log(friends.indexOf("Tóbiás"));
// } else {
//     console.log("Tóbiás nem a barátok között van.");
// }

// const janos = {
//     firtstname: "János",
//     lastname: "Kovács",
//     age : 2027 - 1991,
//     job: "KábelDugdosó",
//     baratai: ["Talabér", "Bazsi", "David"]
//     }
    
//     console.log(janos);
//     console.log (janos.lastname);
//     console.log(janos["lastname"]);
//     const nameKey = "name";

//     console.log(janos["last" + nameKey]);
//     console.log(janos["firtst" + nameKey]);

//     const interestedIn = prompt("Mit szeretnél tudni Jánosról? (firstname, lastname, age, job, baratai)");

//     if (janos[interestedIn]) {
//         console.log(janos[interestedIn]);
//     } else {
//         console.log("Nincs ilyen tulajdonság Jánosnál");
//     }

//     janos.location = "Ecseg";
//     janos["twitter"] = "@janoskovacs";

//     console.log(janos);
// const janos = {
//     firstname: "János",
//     lastname: "Kovács",
//     birthyear: 1991,
//     job: "Kábeldugdosó",
//     friends: ['Balázs', 'Talabér', 'SAEH', 'Ungi Tamás'],
//     hasDriversLincense: true,

//     calcAge: function () {
//         this.age = 2026 - this.birthyear;
//         return this.age;
//     }
// };
// console.log(janos['calcAge'](1991));
// console.log(janos.age);

// for (let rep = 1; rep <= 10; rep++) {
//     console.log(`Ismétlés száma: ${rep}`);

// const janosArray = [
//     'János',
//     'Kovács',
//     2026 - 1991,
//     'Kábeldugdosó',
//     ['Balázs', 'Talabér', 'SAEH', 'Ungi Tamás'],
//     true
// ];

// console.log(janos.array[i])




// const types = [];

// for (let i = 0; i < janosArray.length; i++ ){
//     console.log(janosArray[i],typeof janosArray[i]);
// }

// console.log(types);

// console.log('---csak szöveg---');
// for (let i = 0; i < janosArray.length; i++ ){
//     if (typeof janosArray[i] !== 'string') continue;
//     console.log(janosArray[i],typeof janosArray[i]);
// }


// console.log('---megállás az első számnál---');
// for (let i = 0; i < janosArray.length; i++ ){
//     if (typeof janosArray[i] === 'number') break;
//     console.log(janosArray[i],typeof janosArray[i]);
// }
// console.log('---visszafelé---');

// for (let i = janosArray.length - 1; i >= 0; i-- ){
//     console.log(i, janosArray[i]);
// }

// for ( let ser = 1; ser<=4; ser++){
//     console.log(`Sor száma: ${ser}`);
//     for (let rep = i; rep <=6; rep++){
//         console.log(`Ismétlés száma: ${rep}`);
//     }
// }

// let rep = 100;

// while (rep <= 10)
// {
//     console.log(rep);
//     rep++;
// }

// let dice = Math.trunc(Math.random() * 6 + 1);
// console.log(dice);

// while (dice !== 6) {
//     console.log(`Ezt dobtad: ${dice}`);
//     dice = Math.trunc(Math.random() * 6 + 1);
// }

// if (dice === 6) console.log("A dobásod: 6, vége a játéknak!");

const calcTip = function (bill) {
  return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
};

bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
totals = [];
tips = [];
for (let i = 0; i < bills.length; i++) {
    const tip = calcTip(bills[i]);
    totals.push(bills[i] + tip);
    borravalok.push(bills[i] + tip);
    tips.push(tip);
}

console.log('ezek a borravalók:', borravalok);
console.log('ezek a számlák:', bills);
console.log('ez a végösszegek:', totals);