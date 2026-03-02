const ones = ["", "One", "Two", "Three", "Four", "Five", "Six",
  "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
  "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen"];

const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty",
  "Sixty", "Seventy", "Eighty", "Ninety"];

const convertBelowThousand = (num) => {
  let str = "";
  if (num > 99) {
    str += ones[Math.floor(num / 100)] + " Hundred ";
    num %= 100;
  }
  if (num > 19) {
    str += tens[Math.floor(num / 10)] + " ";
    num %= 10;
  }
  if (num > 0) str += ones[num] + " ";
  return str;
};

export const numberToWords = (amount) => {
  let [rupees, paise] = amount.toFixed(2).split(".");
  rupees = parseInt(rupees);

  let result = "";

  if (rupees >= 10000000) {
    result += convertBelowThousand(Math.floor(rupees / 10000000)) + "Crore ";
    rupees %= 10000000;
  }

  if (rupees >= 100000) {
    result += convertBelowThousand(Math.floor(rupees / 100000)) + "Lakh ";
    rupees %= 100000;
  }

  if (rupees >= 1000) {
    result += convertBelowThousand(Math.floor(rupees / 1000)) + "Thousand ";
    rupees %= 1000;
  }

  result += convertBelowThousand(rupees);

  let finalWords = "Rupees " + result.trim();

  if (parseInt(paise) > 0) {
    finalWords += " and " + convertBelowThousand(parseInt(paise)) + "Paise";
  }

  return finalWords + " Only";
};