let day = 7;
switch(day){
    case 1:
      console.log("It is monday");
      break;
    case 2:
      console.log("It is tuesday.");
      break;
    case 3:
      console.log("It is wednesday.");
      break;
    case 4:
      console.log("It is thursday.");
      break;
    case 5:
      console.log("It is friday.");
      break;
    case 6:
      console.log("It is saturday.");
      break;
    case 7:
      console.log("It is sunday.");
      break;
      default:
        console.log(`${day} is not a day.`);} 

let lettergrade;
switch(true){
  case testscore >= 90:
    lettergrade = "a";
    break;
    case testscore >= 80:
    lettergrade = "b";
    break;
    case testscore >= 70:
    lettergrade = "c";
    break;
    case lettergrade >= 60:
    lettergrade = "d";
    break;
    case lettergrade >= 50:
      lettergrade = "e";
      break;}
console.log(lettergrade);