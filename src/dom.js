export function createDiv(state) {
    const div = document.createElement('div');
    div.textContent = `Count: ${state.count}`;
    return div;
}

export function createWrappedButton(label, onClick) {
    const button = document.createElement('button');
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
}
