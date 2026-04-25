import { store, increment, decrement } from "./store";
import { createWrappedButton, createDiv } from "./dom";

const firstComponentRoot = document.getElementById("root1");
const secondComponentRoot = document.getElementById("root2");

function firstComponentRender(unsubscribe) {
    firstComponentRoot.innerHTML = ''; // очищаем перед перерендером
    firstComponentRoot.appendChild(createDiv(store.getState()));
    firstComponentRoot.appendChild(createWrappedButton("Increment", increment));
    firstComponentRoot.appendChild(createWrappedButton("Decrement", decrement));
    firstComponentRoot.appendChild(
        createWrappedButton("Unsubscribe", unsubscribe)
    );
}

function secondComponentRender(unsubscribe) {
    secondComponentRoot.innerHTML = ''; // очищаем перед перерендером
    secondComponentRoot.appendChild(createDiv(store.getState()));
    secondComponentRoot.appendChild(
        createWrappedButton("Unsubscribe", unsubscribe)
    );
}

const firstComponentUnsubscribe = store.subscribe(() =>
    firstComponentRender(firstComponentUnsubscribe)
);
const secondComponentUnsubscribe = store.subscribe(() =>
    secondComponentRender(secondComponentUnsubscribe)
);

firstComponentRender(firstComponentUnsubscribe);
secondComponentRender(secondComponentUnsubscribe);
