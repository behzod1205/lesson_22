export function uptime(time){
    const hours = Math.floor(time / (60 * 60))
    const minutes = Math.floor((time %  (60 * 60)) / 60)
    const secs = Math.floor(time % 60)

    return `${hours}h ${minutes}m ${secs}s`
}