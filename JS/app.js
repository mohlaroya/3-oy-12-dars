// Oson masalalar (5 ta)
//// 1. Ismni katta harfga aylantirish (Create)
//function capitalizeName(name) {
// Tushuntirish: O‘quvchi ism kiritadi, siz uni katta harfga aylantirib, salomlashuv qo‘shasiz. Masalan, "ali" kiritilsa, "SALOM, ALI!" chiqadi.
// Foydalaniladigan metodlar: toUpperCase(), concat(), trim()
// Input: "ali  " (string)
// Output: "SALOM, ALI!"
// Yo‘l-yo‘riq: Kiritilgan ismning bo‘shliqlarini olib tashlang, katta harfga aylantiring va oldiga "SALOM, " so‘zini qo‘shing.

//   let cleanedName = name.trim();
//   let upperName = cleanedName.toUpperCase();
//   let greeting = "SALOM, ".concat(upperName);
//   return greeting;
// }

// console.log(capitalizeName(" mohi"));

//// 2. Massivga yangi meva qo‘shish (Create)
//function addFruit(fruits, newFruit) {
// Tushuntirish: O‘quvchi mevalar ro‘yxatiga yangi meva qo‘shmoqchi. Masalan, ["olma", "banan"] va "ananas" kiritilsa, yangi ro‘yxat qaytariladi.
// Foydalaniladigan metodlar: push(), slice(), includes()
// Input: ["olma", "banan"], "ananas" (array, string)
// Output: ["olma", "banan", "ananas"]
// Yo‘l-yo‘riq: Agar meva ro‘yxatda bo‘lmasa, uni oxiriga qo‘shing va yangi massiv qaytaring.

//   if (!fruits.includes(newFruit));
//    let updateFruits = fruits.slice();
//    updateFruits.push(newFruit);
//    return fruits;
// }

// console.log(addFruit(["olma", "banan"], "ananas"));
// console.log(addFruit(["olma", "banan"], "banan"));

//// 3. Matn uzunligini o‘qish (Read)
//function countLetters(text) {
// Tushuntirish: O‘quvchi gap yozadi, siz uning harflari sonini hisoblab, "Bu gapda X ta harf bor!" deb javob berasiz.
// Foydalaniladigan metodlar: length, trim(), concat()
// Input: "  Salom dunyo  " (string)
// Output: "Bu gapda 10 ta harf bor!"
// Yo‘l-yo‘riq: Matnni tozalang, harflar sonini hisoblang va natijani xabar sifatida qaytaring.
//   let cleanedText = text.trim();
//   let onlyLetters = cleanedText.replace(/[^a-zA-Z\u0400-\u04FF]/g, "");
//   let letterCount = onlyLetters.length;
//   let result = "Bu gapda ".concat(letterCount, " ta harf bor!");
//   return result;
// }

// console.log(countLetters("Salom, dunyo!"));

//// 4. Massivdagi birinchi elementni yangilash (Update)
//function updateFirstItem(items, newItem) {
// Tushuntirish: O‘quvchi ro‘yxatdagi birinchi narsani yangilamoqchi. Masalan, ["qalam", "ruchka"] va "daftar" kiritilsa, birinchi element o‘zgaradi.
// Foydalaniladigan metodlar: splice(), shift(), push()
// Input: ["qalam", "ruchka"], "daftar" (array, string)
// Output: ["daftar", "ruchka"]
// Yo‘l-yo‘riq: Birinchi elementni yangi element bilan almashtiring va yangi massiv qaytaring.

//    items.shift();
//   items.unshift(newItem);
//   return items;

// }

// console.log(updateFirstItem(["qalam", "ruchka"], "daftar"));

//// 5. Oxirgi so‘zni o‘chirish (Delete)
//function removeLastWord(sentence) {
// Tushuntirish: O‘quvchi gap kiritadi, siz oxirgi so‘zni o‘chirib, qolgan gapni qaytarasiz. Masalan, "Men dars qilyapman" bo‘lsa, "Men dars" qaytadi.
// Foydalaniladigan metodlar: split(), pop(), join()
// Input: "Men dars qilyapman" (string)
// Output: "Men dars"
// Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, oxirgi so‘zni o‘chiring va qolganini birlashtirib qaytaring.
//     let words = sentence.split(" ");
//   words.pop();
//   return words.join(" ");
// }
// console.log(removeLastWord("Men dars qilyapman"));

// O‘rtacha masalalar (10 ta)
//// 6. So‘zlar ro‘yxatini yaratish (Create)
//function createWordList(sentence) {
// Tushuntirish: O‘quvchi gap kiritadi, siz uning so‘zlarini alohida massivga aylantirasiz, lekin faqat 3 harfdan uzun so‘zlarni olib, katta harfga aylantirasiz.
// Foydalaniladigan metodlar: split(), filter(), map(), join()
// Input: "Men kichik dars o‘qiyman" (string)
// Output: ["KICHIK", "O‘QIYMAN"]
// Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, 3 harfdan uzun so‘zlarni tanlang, katta harfga aylantiring va massiv sifatida qaytaring.
//     return sentence
//     .split(" ")
//     .filter(word => word.length > 3)
//     .map(word => word.toUpperCase());
// }
// console.log(createWordList("Men kichik kitob o‘qidim"));

//// 7. Massivga noyob element qo‘shish (Create)
 //unction addUniqueItem(items, newItem) {
// Tushuntirish: O‘quvchi ro‘yxatga yangi element qo‘shmoqchi, lekin u noyob bo‘lishi kerak. Masalan, ["olma", "banan"] va "olma" kiritilsa, o‘zgarish bo‘lmaydi.
// Foydalaniladigan metodlar: includes(), push(), slice(), indexOf()
// Input: ["olma", "banan"], "olma" (array, string)
// Output: ["olma", "banan"]
// Yo‘l-yo‘riq: Element ro‘yxatda bor-yo‘qligini tekshiring, agar yo‘q bo‘lsa, qo‘shing va yangi massiv qaytaring.
//   if (!items.includes(newItem)) {
//     items.push(newItem);
//   }
//   return items;
// }

// console.log(addUniqueItem(["olma", "banan"], "olma"));
// console.log(addUniqueItem(["olma", "banan"], "shaftoli"));

//// 8. Eng uzun so‘zni topish (Read)
//function findLongestWord(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz eng uzun so‘zni topib, "Eng uzun so‘z: X" deb qaytarasiz. Agar bir nechta bo‘lsa, birinchisini oling.
  // Foydalaniladigan metodlar: split(), reduce(), length
  // Input: "Salom kichik dunyo" (string)
  // Output: "Eng uzun so‘z: kichik"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, eng uzun so‘zni toping va xabar sifatida qaytaring.
// let longest = sentence
//     .split(" ")
//     .reduce((a, b) => (b.length > a.length ? b : a));
//   return "Eng uzun so‘z: " + longest;
// }
// console.log(findLongestWord("Salom kichik dunyo"));

//// 9. Massivdagi barcha elementlarni o‘qish (Read)
//function listItemsWithIndex(items) {
  // Tushuntirish: O‘quvchi ro‘yxat kiritadi, siz har bir elementni indeks bilan birga "Indeks X: Y" shaklida qaytarasiz.
  // Foydalaniladigan metodlar: map(), join(), forEach()
  // Input: ["olma", "banan", "anor"] (array)
  // Output: "Indeks 0: olma\nIndeks 1: banan\nIndeks 2: anor"
  // Yo‘l-yo‘riq: Har bir elementni indeks bilan birlashtirib, matn sifatida qaytaring.
//     return items.map((item, index) => `Indeks ${index}: ${item}`).join("\n");
// }
// console.log(listItemsWithIndex(["olma", "banan", "anor"]));

//// 10. So‘zni almashtirish (Update)
//function replaceWord(sentence, oldWord, newWord) {
  // Tushuntirish: O‘quvchi gapdagi ma’lum so‘zni yangisiga almashtirmoqchi. Masalan, "Men dars qilyapman" da "dars" ni "uy" ga o‘zgartiring.
  // Foydalaniladigan metodlar: split(), map(), join(), includes()
  // Input: "Men dars qilyapman", "dars", "uy" (string, string, string)
  // Output: "Men uy qilyapman"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, kerakli so‘zni yangisiga almashtiring va gapni qayta birlashtiring.
//   return sentence
//     .split(" ")
//     .map(word => word === oldWord ? newWord : word)
//     .join(" ");
// }
// console.log(replaceWord("Men dars qilyapman", "dars", "uy"));


//// 11. Massivdagi elementni yangilash (Update)
//function updateItemByIndex(items, index, newItem) {
  // Tushuntirish: O‘quvchi ro‘yxatdagi ma’lum indeksdagi elementni yangilamoqchi. Masalan, ["olma", "banan"], 1, "anor" kiritilsa, banan o‘zgaradi.
  // Foydalaniladigan metodlar: splice(), slice(), length
  // Input: ["olma", "banan"], 1, "anor" (array, number, string)
  // Output: ["olma", "anor"]
  // Yo‘l-yo‘riq: Berilgan indeksdagi elementni yangi element bilan almashtiring va yangi massiv qaytaring.
//    let updated = [...items];
//   if (index >= 0 && index < updated.length) {
//     updated.splice(index, 1, newItem);
//   }
//   return updated;
// }
// console.log(updateItemByIndex(["olma", "banan"], 1, "anor"));

//// 12. So‘zlar sonini kamaytirish (Delete)
//function removeShortWords(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz 3 harfdan qisqa so‘zlarni o‘chirib, qolgan gapni qaytarasiz.
  // Foydalaniladigan metodlar: split(), filter(), join()
  // Input: "Men va u dars qilyapmiz" (string)
  // Output: "Men dars qilyapmiz"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, 3 harfdan qisqa so‘zlarni o‘chiring va qolganini birlashtiring.
//   return sentence
//     .split(" ")
//     .filter(word => word.length >= 3)
//     .join(" ");
// }

// console.log(removeShortWords("Men va u dars qilyapmiz"));

//// 13. Massivdan takrorlanuvchi elementlarni o‘chirish (Delete)
//function removeDuplicates(items) {
  // Tushuntirish: O‘quvchi ro‘yxat kiritadi, siz undagi takrorlanuvchi elementlarni o‘chirib, noyob ro‘yxat qaytarasiz.
  // Foydalaniladigan metodlar: filter(), indexOf(), slice()
  // Input: ["olma", "banan", "olma", "anor"] (array)
  // Output: ["olma", "banan", "anor"]
  // Yo‘l-yo‘riq: Takrorlanuvchi elementlarni o‘chirib, yangi massiv qaytaring.
//     return items.filter((item, index) => items.indexOf(item) === index);
// }
// console.log(removeDuplicates(["olma", "banan", "olma", "anor"]));

//// 14. So‘zlarni teskari tartibda qaytarish (Update)
//function reverseWords(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz so‘zlarni teskari tartibda qaytarasiz. Masalan, "Men dars qilyapman" bo‘lsa, "qilyapman dars Men" chiqadi.
  // Foydalaniladigan metodlar: split(), reverse(), join()
  // Input: "Men dars qilyapman" (string)
  // Output: "qilyapman dars Men"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, tartibini teskarisiga aylantiring va qayta birlashtiring.
//    return sentence
//     .split(" ")
//     .reverse()
//     .join(" ");
// }
// console.log(reverseWords("Men dars qilyapman")); 

//// 15. Massivdagi eng kichik elementni topish (Read)
//function findSmallestItem(items) {
  // Tushuntirish: O‘quvchi sonlar ro‘yxatini kiritadi, siz eng kichik sonni topib, "Eng kichik: X" deb qaytarasiz.
  // Foydalaniladigan metodlar: reduce(), map(), join()
  // Input: [5, 2, 8, 1, 9] (array)
  // Output: "Eng kichik: 1"
  // Yo‘l-yo‘riq: Sonlar ro‘yxatidan eng kichik elementni toping va xabar sifatida qaytaring.
//   let smallest = items.reduce((a, b) => a < b ? a : b);
//   return "Eng kichik: " + smallest;
// }
// console.log(findSmallestItem([5, 2, 8, 1, 9]));

// Qiyin masalalar (15 ta)
//// 16. Harf qo‘shib yangi gap yaratish (Create)
//function addLetterToWords(sentence, letter) {
  // Tushuntirish: O‘quvchi gap va harf kiritadi, siz har bir so‘zning oxiriga shu harfni qo‘shib, yangi gap qaytarasiz. Masalan, "Men dars" va "a" bo‘lsa, "Mena darsa" chiqadi.
  // Foydalaniladigan metodlar: split(), map(), join(), concat()
  // Input: "Men dars", "a" (string, string)
  // Output: "Mena darsa"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, har bir so‘zga harfni qo‘shing va qayta birlashtiring.
//    return sentence
//     .split(" ")
//     .map(word => word + letter)
//     .join(" ");
// }
// console.log(addLetterToWords("Men dars", "a"));

//// 17. Massivga shartli elementlar qo‘shish (Create)
//function addConditionalItems(items, condition, newItem) {
  // Tushuntirish: O‘quvchi ro‘yxat, shart (masalan, "uzunligi 4 dan katta") va yangi element kiritadi. Shartga mos elementlardan keyin yangi element qo‘shiladi.
  // Foydalaniladigan metodlar: flatMap(), slice(), push(), length
  // Input: ["olma", "banan", "anor"], "uzunligi 4 dan katta", "yangi" (array, string, string)
  // Output: ["olma", "banan", "yangi", "anor"]
  // Yo‘l-yo‘riq: Shartga mos elementlarni toping, ulardan keyin yangi element qo‘shing va yangi massiv qaytaring.
//    return items.flatMap(item =>
//     item.length > 4 ? [item, newItem] : [item]
//   );
// }
// console.log(addConditionalItems(["olma", "banan", "anor"], "uzunligi 4 dan katta", "yangi"));

//// 18. So‘zlarning birinchi harfini o‘qish (Read)
//function getFirstLetters(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz har bir so‘zning birinchi harfini olib, ularni katta harfga aylantirib, birlashtirasiz.
  // Foydalaniladigan metodlar: split(), map(), join(), toUpperCase()
  // Input: "salom kichik dunyo" (string)
  // Output: "SKD"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, har bir so‘zning birinchi harfini oling, katta harfga aylantiring va birlashtiring.
//    return sentence
//     .split(" ")
//     .map(word => word[0].toUpperCase())
//     .join("");
// }
// console.log(getFirstLetters("bugun darsga erta bordim"));

//// 19. Massiv elementlarini guruhlash (Read)
//function groupByLength(items) {
  // Tushuntirish: O‘quvchi so‘zlar ro‘yxatini kiritadi, siz ularni uzunligi bo‘yicha guruhlab, "Uzunlik X: [so‘zlar]" shaklida qaytarasiz.
  // Foydalaniladigan metodlar: reduce(), map(), join(), length
  // Input: ["olma", "banan", "anor", "uzum"] (array)
  // Output: "Uzunlik 4: olma, anor, uzum\nUzunlik 5: banan"
  // Yo‘l-yo‘riq: So‘zlarni uzunligi bo‘yicha guruhlang va matn sifatida qaytaring.
//     let groups = items.reduce((acc, word) => {
//     let len = word.length;
//     acc[len] = acc[len] ? [...acc[len], word] : [word];
//     return acc;
//   }, {});
  
//   return Object.entries(groups)
//     .map(([len, words]) => `Uzunlik ${len}: ${words.join(", ")}`)
//     .join("\n");
// }
// console.log(groupByLength(["olma", "banan", "anor", "uzum"]));

//// 20. So‘zni qismiy almashtirish (Update)
//function partialReplace(sentence, oldPart, newPart) {
  // Tushuntirish: O‘quvchi gap va almashtiriladigan so‘z qismini kiritadi, siz uni yangisiga o‘zgartirasiz. Masalan, "salom" da "sal" ni "xayr" ga almashtiring.
  // Foydalaniladigan metodlar: replace(), split(), join(), includes()
  // Input: "salom dunyo", "sal", "xayr" (string, string, string)
  // Output: "xayrli dunyo"
  // Yo‘l-yo‘riq: Gapdagi so‘z qismini yangisiga almashtiring va yangi gap qaytaring.
//   return sentence.replace(oldPart, newPart);
// }
// console.log(partialReplace("salom dunyo", "sal", "Assal"));

//// 21. Massivdagi elementlarni shartli yangilash (Update)
//function updateIfContains(items, condition, newItem) {
  // Tushuntirish: O‘quvchi ro‘yxat va shart kiritadi (masalan, "a harfi bor"), shartga mos elementlarni yangi element bilan almashtiradi.
  // Foydalaniladigan metodlar: map(), includes(), slice(), indexOf()
  // Input: ["olma", "banan", "anor"], "a harfi bor", "yangi" (array, string, string)
  // Output: ["yangi", "yangi", "yangi"]
  // Yo‘l-yo‘riq: Shartga mos elementlarni yangi element bilan almashtiring va yangi massiv qaytaring.
//    return items.map(item => item.includes("a") ? newItem : item);
// }
// console.log(updateIfContains(["olma", "banan", "anor"], "a harfi bor", "yangi"));

//// 22. So‘zlarni uzunligi bo‘yicha o‘chirish (Delete)
//function removeByLength(sentence, maxLength) {
  // Tushuntirish: O‘quvchi gap va maksimal uzunlik kiritadi, siz undan uzun so‘zlarni o‘chirib, qolgan gapni qaytarasiz.
  // Foydalaniladigan metodlar: split(), filter(), join(), length
  // Input: "Men kichik dunyo o‘qiyman", 5 (string, number)
  // Output: "Men dunyo"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, berilgan uzunlikdan katta so‘zlarni o‘chiring va qayta birlashtiring.
//    return sentence
//     .split(" ")
//     .filter(word => word.length <= maxLength)
//     .join(" ");
// }
// console.log(removeByLength("Men kichik qishloqda yashayman", 5)); 


//// 23. Massivdan shartli o‘chirish (Delete)
//function removeIfContains(items, condition) {
  // Tushuntirish: O‘quvchi ro‘yxat va shart kiritadi (masalan, "a harfi bor"), shartga mos elementlar o‘chiriladi.
  // Foydalaniladigan metodlar: filter(), includes(), slice()
  // Input: ["olma", "banan", "anor"], "a harfi bor" (array, string)
  // Output: []
  // Yo‘l-yo‘riq: Shartga mos elementlarni o‘chirib, yangi massiv qaytaring.
//     return items.filter(item => !item.includes("a"));
// }
// console.log(removeIfContains(["olma", "banan", "anor"], "a harfi bor")); 

//// 24. So‘zlarni alifbo tartibida qaytarish (Update)
//function sortWords(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz so‘zlarni alifbo tartibida saralab, yangi gap qaytarasiz.
  // Foydalaniladigan metodlar: split(), sort(), join(), toLowerCase()
  // Input: "banan olma anor" (string)
  // Output: "anor banan olma"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, alifbo tartibida saralang va qayta birlashtiring.
//     return sentence
//     .split(" ")
//     .sort((a, b) => a.localeCompare(b))
//     .join(" ");
// }
// console.log(sortWords("banan olma anor")); 

//// 25. Massivni teskari tartibda yangilash (Update)
//function reverseAndUpdate(items, newItem) {
  // Tushuntirish: O‘quvchi ro‘yxatni teskari tartibga keltiradi va har bir elementni yangi element bilan qo‘shadi.
  // Foydalaniladigan metodlar: reverse(), map(), concat(), slice()
  // Input: ["olma", "banan"], "yangi" (array, string)
  // Output: ["bananyangi", "olmayangi"]
  // Yo‘l-yo‘riq: Ro‘yxatni teskari qiling, har bir elementga yangi elementni qo‘shing va yangi massiv qaytaring.
//     return [...items].reverse().map(item => item + newItem);
// }
// console.log(reverseAndUpdate(["olma", "banan"], "yangi"));

//// 26. Eng ko‘p takrorlangan so‘zni topish (Read)
function findMostFrequentWord(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz eng ko‘p takrorlangan so‘zni topib, "Eng ko‘p: X (Y marta)" deb qaytarasiz.
  // Foydalaniladigan metodlar: split(), reduce(), map(), length
  // Input: "olma banan olma anor" (string)
  // Output: "Eng ko‘p: olma (2 marta)"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, har bir so‘zning takrorlanishini hisoblang va eng ko‘p takrorlanganini qaytaring.
}

//// 27. Massivdagi elementlarni qismiy o‘chirish (Delete)
//function removePartialItems(items, part) {
  // Tushuntirish: O‘quvchi ro‘yxat va qismiy matn kiritadi, u matnni o‘z ichiga olgan elementlar o‘chiriladi.
  // Foydalaniladigan metodlar: filter(), includes(), slice(), toLowerCase()
  // Input: ["olma", "banan", "anor"], "an" (array, string)
  // Output: ["olma"]
  // Yo‘l-yo‘riq: Berilgan matn qismini o‘z ichiga olgan elementlarni o‘chirib, yangi massiv qaytaring.
//     return items.filter(item => !item.toLowerCase().includes(part.toLowerCase()));
// }
// console.log(removePartialItems(["olma", "banan", "anor"], "an")); 

//// 28. So‘zlarni uzunlik bo‘yicha saralash (Update)
//function sortByLength(sentence) {
  // Tushuntirish: O‘quvchi gap kiritadi, siz so‘zlarni uzunligi bo‘yicha (kamayish tartibida) saralab, yangi gap qaytarasiz.
  // Foydalaniladigan metodlar: split(), sort(), join(), length
  // Input: "olma banan anor" (string)
  // Output: "banan olma anor"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, uzunligi bo‘yicha kamayish tartibida saralang va qayta birlashtiring.
//    return sentence
//     .split(" ")
//     .sort((a, b) => b.length - a.length)
//     .join(" ");
// }
// console.log(sortByLength("olma banan anor"));

//// 29. Massivdagi eng uzun elementni topish (Read)
//function findLongestItems(items) {
  // Tushuntirish: O‘quvchi ro‘yxat kiritadi, siz eng uzun elementlarni topib, ularni "Eng uzun: [elementlar]" shaklida qaytarasiz.
  // Foydalaniladigan metodlar: reduce(), filter(), join(), length
  // Input: ["olma", "banan", "anor", "uzum"] (array)
  // Output: "Eng uzun: banan"
  // Yo‘l-yo‘riq: Eng uzun elementlarni toping va matn sifatida qaytaring.
//   let maxLength = Math.max(...items.map(item => item.length));
//   let longest = items.filter(item => item.length === maxLength);
//   return "Eng uzun: " + longest.join(", ");
// }
// console.log(findLongestItems(["olma", "banan", "anor", "uzum"]));

//// 30. So‘zlarni shartli almashtirish (Update)
function conditionalReplace(sentence, condition, newWord) {
  // Tushuntirish: O‘quvchi gap va shart kiritadi (masalan, "3 harfdan uzun"), shartga mos so‘zlarni yangi so‘z bilan almashtiradi.
  // Foydalaniladigan metodlar: split(), map(), join(), length
  // Input: "Men va dars qilyapman", "3 harfdan uzun", "yangi" (string, string, string)
  // Output: "Men va yangi yangi"
  // Yo‘l-yo‘riq: Gapni so‘zlarga ajrating, shartga mos so‘zlarni yangi so‘z bilan almashtiring va qayta birlashtiring.
  return sentence
    .split(" ")
    .map(word => word.length > 3 ? newWord : word)
    .join(" ");
}
console.log(conditionalReplace("Men va dars qilyapman", "3 harfdan uzun", "yangi"));
