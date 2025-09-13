export function checkMemory(freeMemory){
    return (freeMemory / (1024 * 1024 * 1024)).toFixed(2) + " GB"
}