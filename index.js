function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length)
      result.push(left[i] <= right[j] ? left[i++] : right[j++]);
    return result.concat(left.slice(i)).concat(right.slice(j));
  }
  
  function mergeSort(arr) {
    if (!Array.isArray(arr)) throw new Error("Input must be an array");
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
  }
  
 
  const testCases = [
    [3, 0, -2, 7, 4, -5, 0],             
    [5, 1, 3, 3, 2, 5, 1],               
    [-4, -1, 0, 2, 6, 9],                
    [10, 7, 5, 3, 1, 0, -1],             
    [0, 0, -1, -1, -3, 0, 2],         
                                    
  ];
  
 
  for (const arr of testCases) {
    console.log("Input: ", arr);
    console.log("Sorted:", mergeSort(arr), "\n");
  }
  