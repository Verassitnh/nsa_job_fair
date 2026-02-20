function checkSort(fn, arr) {
    const customSort = JSON.stringify(fn(arr));
    const defaultSort = JSON.stringify(arr.sort((a, b) => a - b))

    return customSort === defaultSort;
}

function reportSortResult(fn, arr) {
  // Clone input so the checker doesn't destroy the original array
  const inputCopy = [...arr];

  const isCorrect = checkSort(fn, inputCopy);

  if (isCorrect) {
    console.log(
      "✔ Sorting Passed",
    );
    console.log("Your sorting function produced the correct result 🎉");
  } else {
    console.log(
      "✖ Sorting Failed",
    );
    console.log("Your sorting function did NOT match the expected output.");
  }
}

export default reportSortResult;