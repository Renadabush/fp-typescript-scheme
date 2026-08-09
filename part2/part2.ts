import * as R from "ramda";

const stringToArray = R.split("");


/* Question 1 */
const vowels: string[] = ['a', 'e', 'i', 'o', 'u']; 
const isVowel = (char: string): boolean => ['a', 'e', 'i', 'o', 'u'].includes(char.toLowerCase());
const normalize = R.pipe(
    R.replace(/[^a-zA-Z0-9]/g, ''), 
    R.toLower,
    stringToArray
  );
export const countVowels= (input: string) : number  => {
    return R.pipe(
        stringToArray,        
        R.filter(isVowel),  
        R.length             
      )(input);
};

/* Question 2 */
export const isPalindrome= (input: string): boolean => {
    const cleaned = normalize(input);
    const reversed = R.reverse(cleaned);
    return R.equals(reversed, cleaned);
};
  
/* Question 3 */
export type WordTree = {
    root: string;
    children: WordTree[];
}

export const treeToSentence= (input:WordTree) : string => {
    const collectWords = (tree: WordTree): string[] =>
        R.prepend(
          tree.root,
          R.chain(collectWords, tree.children)
        );
    
      return R.pipe(collectWords, R.join(" "))(input);

};
