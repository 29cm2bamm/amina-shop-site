// Chapter 87 - more ways to use reduce

// the biggest number in a list
export function biggest(numbers) {
    // an empty list has no biggest number
    if (numbers.length === 0) {
        return null;
    }
    return numbers.reduce((best, n) => {
        return n > best ? n : best;
    });
}

// multiply them all: start at 1, not 0
export function multiplyAll(numbers) {
    return numbers.reduce((total, n) => total * n, 1);
}

// count how many times each name appears
export function countEach(names) {
    return names.reduce((tally, name) => {
        tally[name] = (tally[name] ?? 0) + 1;
        return tally;
    }, {});
}

// put each product's name in a group for its type
export function groupByType(products) {
    return products.reduce((groups, p) => {
        groups[p.type] = groups[p.type] ?? [];
        groups[p.type].push(p.name);
        return groups;
    }, {});
}