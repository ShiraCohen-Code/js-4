// ג - מצאי את השגיאות
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  describe() {
    // היה חסר this לפני price כדי לגשת לתכונת המחיר של האובייקט הנוכחי.
    return "המחיר: " + this.price;
  }
}

const item = {
  price: 12,
  amount: 3,
  // לפונקציית חץ אין this משלה, ולכן החלפתי אותה במתודה רגילה כדי לגשת לתכונות האובייקט.
  total()  {
    return this.price * this.amount;
  }
};

// הייתה חסרה המילה new ליצירת מופע חדש של המחלקה.
const bread = new Product("חלה", 12);
// קודם שני המשתנים הצביעו על אותו אובייקט, ולכן השתמשתי ב־spread כדי ליצור עותק נפרד.
const sale = {...bread};
sale.price = 10;
const text = JSON.stringify(bread);
const data = JSON.parse(text);

console.log(bread.describe());
console.log(item.total());
console.log(bread.price);
console.log(sale.price);
// לאחר ההמרה מ־JSON המתודות לא נשמרו, ולכן יצרתי מופע חדש של Product.
const newData = new Product(data.name, data.price);
console.log(newData.describe());