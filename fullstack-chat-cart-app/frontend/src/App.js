import React, { useEffect, useState } from "react";
import axios from "axios";
import Cart from "./Cart";
import Chat from "./Chat";
import { Provider } from "react-redux";
import store from "./store";

function App() {
const [products, setProducts] = useState([]);

useEffect(() => {
axios.get("http://localhost:5000/products")
.then(res => setProducts(res.data));
}, []);

return ( <Provider store={store}> <div> <h1>Shopping + Chat App</h1> <Cart products={products} /> <Chat /> </div> </Provider>
);
}

export default App;
