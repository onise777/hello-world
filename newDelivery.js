// delivery.js - პროგრამა ამოწმებს დისტანციას, შეკვეთის ჯამს და არის თუ არა წევრი ამ ინფორმაციის გამოყენებით გამოითვლის მიტანის და ორდერის ფასს
// Rules: 1. თუ შეკვეთა 50 ლარე მეტია და კლუბის წევრი არის მიტანა უფასო არის
// 2. მიტანა დამოკიდებული არის კილომეტრზე ყოველი ერთი კილომეტრი 2 ლარრი აარის
// 3. თუ არ არის წევრი და ჯამი არ აღემატება 50 ლარს
//   მიტანა  გამოითველბა კილომეტრების შესაბამისად
// აქ მხოლოდ პრემიუმ ნივთები იყიდება და ძვირია გადატანა :)



// data
const orderTotal = 75;
const distanceKm = 8;
const isMember = true;

// calculation
let deliveryFee = distanceKm * 2;
let message = "";


// decision

if (orderTotal > 50  && isMember && distanceKm > 0){

    message = (`
        ჯამი: ${orderTotal}₾
        თქვენი შეკვეთა აღემატება 50₾ ლარს და ხართ კლუბის წევრი
        მიტანა უფასოაა`);

   
        

}else if (orderTotal <= 50 && isMember){

    message =(`
        თქვენი პროდუქტის ღირებულება:${orderTotal}₾
        მიტანის სერვისის ღირებულება:${deliveryFee}₾
                                ჯამი:${orderTotal + deliveryFee}₾ 
        თუ 50₾-ზე მეტი შენაძენი, მიტანა უფასო `);
}



else if ( distanceKm && isMember === false  ){
    
    message =(`           
        თქვენი შეკვეთა ${orderTotal}₾ 
        მიტანის სერვისის დავალიანება ${deliveryFee}₾ 
        ჯამი:${orderTotal + deliveryFee}₾  `);
    
    message += (`გახდით ჩვენი კლუბის წევრი და შეკვეთებზე რომლებიც აღემატება 50 ლარს მიიღებთ უფასო მიტანის სერვისს :) `);

} else if(distanceKm === 0 && isMember === false){
    message=(`
    ადგილზე მოსვლა 
    თქვენი პროდუქტების ღირებულება: ${orderTotal}₾
    გახდით ჩვენი წევრი და შეკვეთებე რომელიც
    აღემატება 50 ლარს მიიღებთ უფასო მიტანის სერვისს :)`);
} else if(distanceKm === 0 ){
    message=(`თქვენი პროდუქტების ჯამი: ${orderTotal}₾`);
} else {
    message=(`error :(`);
}
   
// result 
console.log(message);



   
