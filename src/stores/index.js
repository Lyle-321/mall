import { createPinia } from "pinia";
import persist from "pinia-plugin-persistedstate";
import { useUserStore } from "./modules/user.js";
import { useSearchStore } from "./modules/searchhistory.js";
import { useCartStore } from "./modules/cart.js"

const pinia = createPinia();
pinia.use(persist);

export default pinia;
export { useUserStore, useSearchStore, useCartStore }
