////////////////// get Name of today
function ifElse()
{
    var today=new Date();
    today=today.getDay();
    console.log(today)
    if(today==0)
    {
alert("It's Sunday")
    }
    else if(today==1)
    {
        alert("It's Monday")
    }
    else if(today==2)
    {
        alert("It's Tuesday")
    }
    else if(today==3)
    {
        alert("It's Wednesday")
    }
    else if(today==4)
    {
        alert("It's Thrusday")
    }
    else if(today==5)
    {
        
        alert("It's Friday")
    }
    else
    {
        alert("It's Saturday")

    }
}



let today =new Date();
today=today.getDay();
console.log(today)
 function switchstatement ()
 {
     switch(today)
     {
         case 0:
             alert("It's Sunday")
             break;

             case 1:
    alert("It's Monday")
    break;

    case 2:
     alert("It's Tuesday")
      break;
         case 3:
        alert("It's wednesday")
    break;
        case 4:
       alert("It's Thrusday")
          break;
         case 5:
      alert("It's Friday")
     break;            
         default:
       alert("It's Saturday")
         break;
    }
    
 }
function askName()
{
/// for loop
 //for(var i=0;i<5;i++)
 //{
   //  console.log(i);
     
 //}

/// while loop
//var i=0;
//while(i<4)
//{
//console.log(i)

//i++;
///}

 //do while loop
//var k=5;
//do{
    //console.log(k);
  //  k++;
//}
//while(k<3)

}
////////// ask Name

function askName() {
 
    let name;
  
    do {
      name = prompt("Enter your name:");
      console.log(name);
    } while (name === null || name === "" || name.length < 3);
  
    document.getElementById("output").innerHTML = name;
  }
function clear() 
{
    document.getElementById('output').innerHTML="";
}
 

    


