// Chapter 88 - edge cases in the shop

// quantities typed in a form arrive as text
export function toNumbers(texts) {
    return texts.map((text) => Number(text));
}

// missing means null or undefined - not 0, not ""
export function isMissing(value) {
    return value === null || value === undefined;
}

// run an action: give back its error's name, if any
export function errorName(action) {
    try {
        action();
        return "no error";
    } catch (error) {
        return error.name;
    }
}

// read a search word from a page address
export function readSearch(text) {
    try {
        return decodeURIComponent(text);
    } catch (error) {
        return "";
    }
}