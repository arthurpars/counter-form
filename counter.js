let count = 0;
function getCount() {
  return count;
}
function increment() {
  count++;
}

function reset() {
  count = 0;
}
export { increment, reset, getCount };
