const home = "/";
const about = "/about";
const contact = "/contact";
const menu = "/menu";
const shop = "/shop";


export const isHomeSelected = (currentPath) => currentPath === home;
export const isAboutSelected = (currentPath) => currentPath === about;
export const isContactSelected = (currentPath) => currentPath === contact;
export const isMenuSelected = (currentPath) => currentPath === menu;
export const isShopSelected = (currentPath) => currentPath === shop;