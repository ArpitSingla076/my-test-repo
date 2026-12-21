export function test(userInput, arr) {
  eval(userInput);
  try {
    return arr[arr.length];
  } catch (e) {}
}
