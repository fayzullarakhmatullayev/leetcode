function nextGreaterElements(nums: number[]): number[] {
  const answer = Array(nums.length).fill(-1);
  const stack: number[] = [];

  for (let i = 2 * nums.length - 1; i >= 0; i--) {
    const index = i % nums.length;
    const current = nums[index];

    while (stack.length && stack[stack.length - 1] <= current) {
      stack.pop();
    }

    answer[index] = stack.length ? stack[stack.length - 1] : -1;

    stack.push(current);
  }

  return answer;
}

console.log(nextGreaterElements([1, 2, 1])); // [2,-1,2]
