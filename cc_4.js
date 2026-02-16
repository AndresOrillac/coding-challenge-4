let Products = [{Name:"Oled TV", Category:"Electronics", Price:"800", Inventory:"50"},
{Name:"Hoodie", Category:"Apparel", Price:"120", Inventory:"70"},
{Name:"Bananas", Category:"Groceries", Price:"2", Inventory:"100"},
{Name:"Bed", Category:"Household", Price:"1000", Inventory:"15"}]

console.log("Discounts")
for (const product of products){
    let Discount = 0;
    switch(product.Category){case "Apparel":
        Discount = 0.15
        break;
        case "Groceries":
            case "Household":
            Discount = 0.10
            break;
            case "Electronics":
                Discount = 0.20;
                break;
                default:
                    Discount = 0
    }
    product.DiscountPrice = product.price * (1-Discount)
}
let customerType = "Student";

function applyDiscount (basePrice, customerType){
    let additionalDiscount = 0
    if (customerType == "Student"){
additionalDiscount = 0.05;
    }
    else if (customerType == "Senior"){
additionalDiscount = 0.07;
    }
    else {
        additionalDiscount = 0
    }
    return basePrice * (1-additionalDiscount);
}
let checkout = [
[0,2], [2,4] , [1,2,2]

];
for (let i = 0; i <2; i++){
    let customerTotal = i + 1;
    let checkoutAmount = 0
console.log (`Customer ${costumerTotal}:`)
for (let productIndex of customerCheckout[i]) {
    let product = products[productIndex]
    checkoutAmount += product.discountPrice
    --product.inventory;}
let finalTotal = checkoutAmount * (1 - additionalDiscount)
console.log(`Total after additional discount: $${finalTotal.toFixed(2)}`);
}
for (let item in products[0])
    console.log(`${item}: ${products[0][item]}`)
for (let product of products)  {
    console.log(`${product.name}: ${product.inventory} products remaining`);
};
