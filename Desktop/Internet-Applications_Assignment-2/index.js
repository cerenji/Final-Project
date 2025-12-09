// 1 - Reversing a string

let userString = prompt("Please enter a string: ");
let reversedString = [];
let stringLength = userString.length
for(let charIndex = stringLength - 1; charIndex >= 0; charIndex--) {
	reversedString.push(userString[charIndex]);
}
let ans = reversedString.join("");
alert("The new reversed string is: " + ans);

// 2 - Check for palindrome

while(true) {
    let num = prompt("Please enter an integer: ");
    intNum = Number(num);
    if (intNum%1 != 0) {
	    alert("The value must be an integer.");
        continue;
    let isPalindrome = true;
    } else {
            for(let count=0; count < num.length/2; count++) {
	            if(num[count] !== num[(num.length-1)-count]) {
                    isPalindrome = false;
                    break;
                } else {
	                isPalindrome = true; }
            }
        }
        if(isPalindrome == true) {
            alert(num + " is a palindrome.");
        } else {
            alert(num + " is not a palindrome.");
        }
    break;
}

// 3 - Calculate total bill including desired tip

let bill = Number(prompt("Please enter your subtotal: "));
let tip = Number(prompt("Please enter your desired tip as a percent: "));
let total = (tip/100 * bill) + bill
alert("Your total including gratuity is: $" + total);