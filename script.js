function countVowels(str) {
     const vowels = ["a","e","i","o","u","A","E","I","O","U"];
     let count = 0;

    for (let char of str) {
        if (vowels.includes(char)) {
             count++;
        }
    }
    return count;
}

function secondLargest(arr) {
    arr.sort((a, b) => b - a);
    return arr[1];
}

function isAnagram(str1, str2) {
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();
    
    let sorted1 = str1.split('').sort().join('');
    let sorted2 = str2.split('').sort().join('');

    return sorted1 === sorted2;
}

function twoSum (array,target){
    for (let i = 0; i < array.length; i++) { 
        for(let j = i+1;j < array.length;j ++) {
            if(array[i] + array[j] == target) {
                return [i,j]
            }
        }
    }
    return null;
}
function isPalindrome(str) {
    for (let i = 0; i < str.length; i++) {          
    if (str[i] !== str[str.length - 1 - i]) {     
      return false;                               
    }
  }
  return true;                                    
}

function toRoman(num) {
    const romanNumerals = [
        ["M", 1000],
        ["CM", 900],
        ["D", 500],
        ["CD", 400],
        ["C", 100],
        ["XC", 90],
        ["L", 50],
        ["XL", 40],
        ["X", 10],
        ["IX", 9],
        ["V", 5],
        ["IV", 4],
        ["I", 1]
    ];

    let result = "";
    for (let [roman, value] of romanNumerals) {
        while (num >= value) {
            result += roman;
            num -= value;
        }
    }
    return result;
}
function showResult(id, value) {
    document.getElementById(id).textContent = value;
}
function countVowelsResult() {
    const str = document.getElementById("vowelInput").value;
    showResult("vowelResult", "Vowels: " + countVowels(str));
}

function secondLargestResult() {
    const arr = document.getElementById("secondInput").value.split(',').map(Number);
    showResult("secondResult", "Second Largest: " + secondLargest(arr));
}

function anagramResult() {
    const str1 = document.getElementById("anagram1").value;
    const str2 = document.getElementById("anagram2").value;
    const result = isAnagram(str1,str2) ? "anagrams" : "not anagrams";
    showResult("anagramResult", result);
}

function twoSumResult() {
    const array = document.getElementById("twoSumArray").value.split(',').map(Number);
    const target = Number(document.getElementById("twoSumTarget").value);
    const result = twoSum(array,target);
    showResult("twoSumResult", result ? "Indices: [" + result + "]" : "No pair found");
}

function palindromeResult() {
    const str = document.getElementById("palindromeInput").value;
    const result = isPalindrome(str) ? "Palindrome " : "Not a palindrome";
    showResult("palindromeResult", result);
}
function romanResult() {
    const input = document.getElementById("numberInput").value;
    const number = parseInt(input);
    const output = document.getElementById("romanResult");

    if (!number || number <= 0 || number > 3999) {
        output.textContent = "Number from 1 to 3999 ";
        output.className = "error";
    } else {
        output.textContent = toRoman(number);
        output.className = "success";
    }
}




