export function stringToBoolean(str) {
    if (!str) return false

    str = str.toLowerCase().trim()

    const truthy = ["true", "1", "yes", "y", "on"]
    const falsy = ["false", "0", "no", "n", "off", "null", "undefined", "nan", ""]

    if (truthy.includes(str)) return true
    if (falsy.includes(str)) return false

}
