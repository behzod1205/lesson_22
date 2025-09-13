export function filterArray(arr, condition){
    return arr.filter(num => eval(condition))
}