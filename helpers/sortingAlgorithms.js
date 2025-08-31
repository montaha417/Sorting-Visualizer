//bubble sort
export async function bubbleSort(array, drawBars, sleep) {
  let n = array.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        drawBars(array, [j, j + 1]);
        await sleep(200);
      }
    }
  }
}

//marge sort
export async function mergeSort(array, drawBars, sleep) {
  async function merge(arr, left, mid, right) {
    let n1 = mid - left + 1;
    let n2 = right - mid;

    let leftArr = arr.slice(left, mid + 1);
    let rightArr = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      drawBars(arr, [k]); // highlight the updated bar
      await sleep(200);
      k++;
    }

    while (i < n1) {
      arr[k] = leftArr[i];
      i++;
      drawBars(arr, [k]);
      await sleep(200);
      k++;
    }

    while (j < n2) {
      arr[k] = rightArr[j];
      j++;
      drawBars(arr, [k]);
      await sleep(200);
      k++;
    }
  }

  async function mergeSortRecursive(arr, left, right) {
    if (left < right) {
      let mid = Math.floor((left + right) / 2);
      await mergeSortRecursive(arr, left, mid);
      await mergeSortRecursive(arr, mid + 1, right);
      await merge(arr, left, mid, right);
    }
  }

  await mergeSortRecursive(array, 0, array.length - 1);
}


//INSERTION SORT
export async function insertionSort(array, drawBars, sleep) {
  let n = array.length;
  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;

    // Move elements of array[0..i-1], that are greater than key,
    // to one position ahead of their current position
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      drawBars(array, [j, j + 1]);
      await sleep(200);
      j--;
    }
    array[j + 1] = key;
    drawBars(array, [j + 1]);
    await sleep(200);
  }
}

//SELCTION SORT
export async function selectionSort(array, drawBars, sleep) {
  let n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      // Highlight the current candidate and the item being compared
      drawBars(array, [minIdx, j]);
      await sleep(200);

      if (array[j] < array[minIdx]) {
        minIdx = j;
        // Highlight new minimum index
        drawBars(array, [minIdx]);
        await sleep(200);
      }
    }

    if (minIdx !== i) {
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      drawBars(array, [i, minIdx]);
      await sleep(200);
    }
  }
}

//QUICK SORT
export async function quickSort(array, drawBars, sleep) {
  async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      drawBars(arr, [j, high]);
      await sleep(200);

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        drawBars(arr, [i, j]);
        await sleep(200);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    drawBars(arr, [i + 1, high]);
    await sleep(200);
    return i + 1;
  }

  async function quickSortRecursive(arr, low, high) {
    if (low < high) {
      let pi = await partition(arr, low, high);
      await quickSortRecursive(arr, low, pi - 1);
      await quickSortRecursive(arr, pi + 1, high);
    }
  }

  await quickSortRecursive(array, 0, array.length - 1);
}

