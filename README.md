// ჩემი პროფილი და ჩემს თავზე ცოტა რამეს გაგიზიარებთ
const firstName = "ონისე";
const Surname = "გვანცელაძე";
const cityName = "თბილისი";
let favoriteGame = "MLBB";
let age = 21;
let sessionsDone = 2;
const heLovesMusic = true;
const hedoesntLike = false; 
 age = 22;
 age2 = age + 1;


    // ${hedoesntLike} ზე განძრახულად არის დაწერილი არასწორად აჩვენებს რომ იტყუება და არ უყვარს
 


console.log(`გამარჯობა ჩემი სახელი არის  ${firstName}  ${Surname}. 
   \n მე ვარ  ${age} წლის მალე გავხდები ${age2} წლის,  ვცხოვრომ ქალაქ  ${cityName}ში.              
    \n მე მიყვარს მუსიკა   ${heLovesMusic}.
    \n და ასევე მიყვარს ვარჯიში ${hedoesntLike}. 
    \n ჩემი ტელეფონის ნომერი არის ${typeof age}.
   \n  ჩემი მეილი არის  ${typeof firstName}. 
   \n ჩემი სიმაღლე არის ${typeof age}
   \n ასევე მომწონს ${typeof heLovesMusic}.
   
   `);

   console.log("მადლობა ყურადღებისთვის");
   
//node -v დაწეერა v26.14.0
// git --version დაწერა git version 2.56.1.windows.2


კოდის შედეგი:---------------------

გამარჯობა ჩემი სახელი არის  ონისე  გვანცელაძე. 
   
 მე ვარ  22 წლის მალე გავხდები 23 წლის,  ვცხოვრომ ქალაქ  თბილისიში.              
    
 მე მიყვარს მუსიკა   true.
    
 და ასევე მიყვარს ვარჯიში false. 
    
 ჩემი ტელეფონის ნომერი არის number.
   
  ჩემი მეილი არის  string. 
   
 ჩემი სიმაღლე არის number
   
 ასევე მომწონს boolean.
   
   
მადლობა ყურადღებისთვის

