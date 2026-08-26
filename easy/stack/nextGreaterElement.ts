function nextGreaterElement1(nums1: number[], nums2: number[]): number[] {
  const map: Map<number, number> = new Map();

  for (let i = 0; i < nums2.length; i++) {
    map.set(nums2[i], -1);
    for (let j = i + 1; j < nums2.length; j++) {
      if (nums2[i] < nums2[j]) {
        map.set(nums2[i], nums2[j]);
        break;
      }
    }
  }

  return nums1.map((val: number) => map.get(val) ?? -1);
}

function nextGreaterElement(nums1: number[], nums2: number[]): number[] {
  const map = new Map<number, number>();
  const stack: number[] = [];

  for (let i = nums2.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] <= nums2[i]) {
      stack.pop();
    }

    map.set(nums2[i], stack.length ? stack[stack.length - 1] : -1);

    stack.push(nums2[i]);
  }

  return nums1.map((num) => map.get(num)!);
}

console.log(nextGreaterElement([1, 3, 5, 2, 4], [6, 5, 4, 3, 2, 1, 7])); // [7,7,7,7,7]
