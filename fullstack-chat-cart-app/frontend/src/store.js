import { createStore } from "redux";

const initialState = {
cart: []
};

function reducer(state = initialState, action) {
switch (action.type) {
case "ADD":
return { ...state, cart: [...state.cart, action.payload] };
default:
return state;
}
}

const store = createStore(reducer);

export default store;
