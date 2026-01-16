const merge = function(left, right){
    const sortedArr = [];
    let leftPtr = 0;
    let rightPtr = 0;

    while(leftPtr<left.length && rightPtr<right.length){
        if(left[leftPtr]<right[rightPtr]){
            sortedArr.push(left[leftPtr]);
            leftPtr++;
        }
        else{
            sortedArr.push(right[rightPtr]);
            rightPtr++;
        }
    }

    while(leftPtr<left.length){
        sortedArr.push(left[leftPtr]);
        leftPtr++;
    }

    while(rightPtr<right.length){
        sortedArr.push(right[rightPtr]);
        rightPtr++;
    }
    

    return sortedArr;
}


const mergeSort = function(unsortedArr){

    if(unsortedArr.length == 0) return [];
    if(unsortedArr.length == 1) return unsortedArr;

    let unsortedLeft = mergeSort(unsortedArr.slice(0, Math.floor(unsortedArr.length/2)));
    let unsortedRight = mergeSort(unsortedArr.slice(Math.floor(unsortedArr.length/2), unsortedArr.length+1));

    return merge(unsortedLeft, unsortedRight);
}


export { mergeSort };




















