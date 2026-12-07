class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
       let stack =[];
       let bracket = {
          ')':'(',
          ']':'[',
          '}':'{'
       }
       for (let char of s){
          if(bracket[char]){
            if(bracket[char] != stack[stack.length-1]){
                return false
            }
            stack.pop()
          }else{
            stack.push(char)
          }
       }
       return stack.length === 0
    }
}
