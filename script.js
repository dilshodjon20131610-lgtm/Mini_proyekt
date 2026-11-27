const regions = [
  "Andijon", "Buxoro", "Farg‘ona",
  "Jizzax", "Namangan", "Navoiy", "Qashqadaryo",
  "Samarqand", "Sirdaryo", "Surxondaryo", "Toshkent", "Xorazm"
];

const stars = document.querySelector(".stars");
const regionInfo = document.querySelector("#region-info");

regions.forEach((region) => {
  const star = document.createElement("button");
  const regionName = `${region} viloyati`;

  star.type = "button";
  star.className = "star";
  star.textContent = "★";
  star.setAttribute("aria-label", regionName);

  star.addEventListener("click", () => {
    regionInfo.textContent = regionName;
  });

  stars.append(star);
});

const colorInfo = {
  blue: "Moviy rang — osmon va suv ramzi. Osmon yurtimiz uzra yoyilgan kenglikni, suv esa hayot manbaini eslatadi. Moviy rang halollik, sadoqat va donishmandlikni ham ifodalaydi.",

  white: "Oq rang — tinchlik va poklik ramzi. U insonning sof niyatlari, beg‘ubor orzulari va ichki go‘zallikka intilishini ifodalaydi.",

  green: "Yashil rang — tabiatning yangilanishi ramzi. Bahorda daraxtlar barg chiqarib, yer ko‘karishi shu rangni eslatadi. Yashil rang yoshlik, umid va quvonchni ham anglatadi.",

  red: "Qizil chiziqlar — hayotiy kuch ramzi. Ular tomirlarimizda oqayotgan qonni eslatadi. Bayroqda bu ikki ingichka chiziq oq rangning tepasida va pastida joylashgan."
};

const colorButtons = document.querySelectorAll(
  ".flag .blue, .flag .white, .flag .green, .flag .red"
);

colorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const color = button.classList[0];
    regionInfo.textContent = colorInfo[color];
  });
});

const moonButton = document.querySelector(".flag .moon");

moonButton.addEventListener("click", () => {
  regionInfo.textContent =
    "Yarim oy xalqimizning tarixiy an’analari va O‘zbekiston mustaqilligi ramzidir. Yarim oy Islom madaniyatida ham keng tarqalgan bo‘lib, xalqimizning musulmon madaniy merosini eslatadi.";
});