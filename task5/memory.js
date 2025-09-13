export function memory(freeMem, totalMem){
    
    return {
        freeMemory: (freeMem / (1024 * 1024 * 1024)).toFixed(2) + " GB",
        totalMemory: (totalMem / (1024 * 1024 * 1024)).toFixed(2) + " GB",
        percent: ((freeMem / totalMem) * 100).toFixed(2) + "%"
    }
}