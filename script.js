function mostFrequentLetter(str){
  let count = {};
  for (const char of str.toLowerCase()) {
    if(count[char] === undefined){
      count[char] = 1;
    }else{
      count[char] = count[char] + 1
    }
  }
  return count
}

console.log(mostFrequentLetter("JavaScript"))
console.log(mostFrequentLetter("Hello"))
console.log(mostFrequentLetter("react"))