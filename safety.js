// Chapter 89 - a safer, clearer shop

// show a name a visitor typed
export function showName(box, name) {
    box.textContent = name;
}

// a picture needs words for people who cannot see it
export function makeImage(src, words) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = words;
    return image;
}

// a label says what a box is for
export function makeField(id, words) {
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = words;
    const input = document.createElement("input");
    input.id = id;
    return [label, input];
}

// screen readers read this out when it changes
export function makeNotice() {
    const notice = document.createElement("p");
    notice.setAttribute("aria-live", "polite");
    return notice;
}

// many phones are about 390 pixels wide
export function isNarrow(width) {
    return width <= 390;
}