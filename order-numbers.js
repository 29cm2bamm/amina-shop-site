// Chapter 86 - a generator: order numbers

export function* orderNumbers(start, count) {
    // pause after each number until next() is called
    for (let n = start; n < start + count; n++) {
        yield n;
    }
}