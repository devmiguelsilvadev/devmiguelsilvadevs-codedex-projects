function isPalindrome(word) {
  let reverseWord = "";

  let lowerCaseWord = word.toLowerCase();

  for (let i = lowerCaseWord.length - 1; i >= 0; i--) {
    reverseWord = reverseWord + lowerCaseWord[i];
  }
  
  return reverseWord === lowerCaseWord;
}

console.log(isPalindrome("Racecar"));
