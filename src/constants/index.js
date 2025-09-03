import product1 from "../assets/images/product/appetizer.png";
import product2 from '../assets/images/product/beverage.png';
import product3 from '../assets/images/product/dessert.png';
import product4 from '../assets/images/product/maincourse.png';
import product5 from '../assets/images/product/salad.png';
import product6 from '../assets/images/product/soup.png';
import product7 from '../assets/images/product/pizza.png';
import product8 from '../assets/images/product/coffee.png';
import product9 from '../assets/images/product/burger.png';
import product10 from '../assets/images/product/icecream.png';

// icons 
import { LayoutDashboard, UtensilsCrossed, BadgeDollarSign, ShoppingCart, TrendingUp, CircleUserRound, Settings, CircleHelp } from "lucide-react";
import { MdOutlineTableBar } from "react-icons/md";
import { TbFileReport } from "react-icons/tb";

export const homemenus = [
  { id: 1, label: "Dashboard", icon: LayoutDashboard, color: "text-black", href: "/dashboard" },
  { id: 2, label: "Menus", icon: UtensilsCrossed, color: "text-orange-500", href: "/menu" },
  { id: 3, label: "Sales", icon: BadgeDollarSign, color: "text-orange-500", href: "/sale" },
  { id: 4, label: "Orders", icon: ShoppingCart, color: "text-purple-500", href: "/order" },
  { id: 5, label: "Tables", icon: MdOutlineTableBar, color: "text-green-500", href: "/table" },
  { id: 6, label: "Users", icon: CircleUserRound, color: "text-lime-500", href: "/user" },
  { id: 7, label: "Reports", icon: TbFileReport, color: "text-violet-500", href: "/report" },
  { id: 8, label: "Settings", icon: Settings, color: "text-red-500", href: "/setting" },
  { id: 9, label: "Help", icon: CircleHelp, color: "text-violet-500", href: "/help" }
];

export const popularProducts = [
  {
    id: 1,
    image: product1,
    name: 'Product1',
    numberOfOrders: 250,
  },
  {
    id: 2,
    image: product2,
    name: 'Product2',
    numberOfOrders: 190,
  },
  {
    id: 3,
    image: product3,
    name: 'Product3',
    numberOfOrders: 300,
  },
  {
    id: 4,
    image: product4,
    name: 'Product4',
    numberOfOrders: 220,
  },
  {
    id: 5,
    image: product5,
    name: 'Product5',
    numberOfOrders: 270,
  },
  {
    id: 6,
    image: product6,
    name: 'Product2',
    numberOfOrders: 180,
  },
  {
    id: 7,
    image: product7,
    name: 'Product7',
    numberOfOrders: 210,
  },
  {
    id: 8,
    image: product8,
    name: 'Product8',
    numberOfOrders: 310,
  },
  {
    id: 9,
    image: product9,
    name: 'Product9',
    numberOfOrders: 140,
  },
  {
    id: 10,
    image: product10,
    name: 'Product10',
    numberOfOrders: 160,
  },
];

export const allDishes = [
  {
    id: 1,
    name: "Appetizer 1",
    price: 250,
    image: product1
  },
  {
    id: 2,
    name: "Appetizer 2",
    price: 300,
    image: product1
  },
  {
    id: 3,
    name: "Appetizer 3",
    price: 350,
    image: product1
  },
  {
    id: 4,
    name: "Appetizer 4",
    price: 100,
    image: product1
  },
  {
    id: 5,
    name: "Appetizer 5",
    price: 120,
    image: product1
  },
  {
    id: 6,
    name: "Appetizer 6",
    price: 220,
    image: product1
  },
  {
    id: 7,
    name: "Beverage 1",
    price: 400,
    image: product2
  },
  {
    id: 8,
    name: "Beverage 2",
    price: 350,
    image: product2
  },
  {
    id: 9,
    name: "Beverage 3",
    price: 450,
    image: product2
  },
  {
    id: 10,
    name: "Beverage 4",
    price: 180,
    image: product2
  },
  {
    id: 11,
    name: "Beverage 5",
    price: 300,
    image: product2
  },
  {
    id: 12,
    name: "Beverage 6",
    price: 500,
    image: product2
  },
  {
    id: 13,
    name: "Dessert 1",
    price: 400,
    image: product3
  },
  {
    id: 14,
    name: "Dessert 2",
    price: 350,
    image: product3
  },
  {
    id: 15,
    name: "Dessert 3",
    price: 450,
    image: product3
  },
  {
    id: 16,
    name: "Dessert 4",
    price: 180,
    image: product3
  },
  {
    id: 17,
    name: "Main Course 1",
    price: 400,
    image: product4
  },
  {
    id: 18,
    name: "Main Course 2",
    price: 350,
    image: product4
  },
  {
    id: 19,
    name: "Main Course 3",
    price: 450,
    image: product4
  },
  {
    id: 20,
    name: "Main Course 4",
    price: 180,
    image: product4
  },
  {
    id: 21,
    name: "Main Course 5",
    price: 300,
    image: product4
  },
  {
    id: 22,
    name: "Salad 1",
    price: 50,
    image: product5
  },
  {
    id: 23,
    name: "Salad 2",
    price: 80,
    image: product5
  },
  {
    id: 24,
    name: "Salad 3",
    price: 120,
    image: product5
  },
  {
    id:25,
    name: "Soup 1",
    price: 120,
    image: product6
  },
  {
    id: 26,
    name: "Soup 2",
    price: 130,
    image: product6
  },
  {
    id: 27,
    name: "Soup 3",
    price: 140,
    image: product6
  },
  {
    id: 28,
    name: "Soup 4",
    price: 160,
    image: product6
  },
  {
    id: 29,
    name: "Soup 5",
    price: 150,
    image: product6
  },
  {
    id: 30,
    name: "Soup 6",
    price: 110,
    image: product6
  },
  {
    id: 31,
    name: "Pizza 1",
    price: 100,
    image: product7
  },
  {
    id: 32,
    name: "Pizza 2",
    price: 150,
    image: product7
  },
  {
    id: 33,
    name: "Pizza 3",
    price: 250,
    image: product7
  },
  {
    id: 34,
    name: "Pizza 4",
    price: 180,
    image: product7
  },
  {
    id: 35,
    name: "Coffee 1",
    price: 200,
    image: product8
  },
  {
    id: 36,
    name: "Coffee 2",
    price: 250,
    image: product8
  },
  {
    id: 37,
    name: "Coffee 3",
    price: 150,
    image: product8
  },
  {
    id: 38,
    name: "Coffee 4",
    price: 300,
    image: product8
  },
  {
    id: 39,
    name: "Coffee 5",
    price: 350,
    image: product8
  },
  {
    id: 40,
    name: "Burger 1",
    price: 200,
    image: product9
  },
  {
    id: 41,
    name: "Burger 2",
    price: 250,
    image: product9
  },
  {
    id: 42,
    name: "Burger 3",
    price: 150,
    image: product9
  },
  {
    id: 43,
    name: "Burger 4",
    price: 300,
    image: product9
  },
  {
    id: 44,
    name: "burger 5",
    price: 350,
    image: product9
  },
  {
    id: 45,
    name: "Ice cream 1",
    price: 200,
    image: product10
  },
  {
    id: 46,
    name: "Ice cream 2",
    price: 250,
    image: product10
  },
  {
    id: 47,
    name: "Ice cream 3",
    price: 150,
    image: product10
  },
  {
    id: 48,
    name: "Ice cream 4",
    price: 300,
    image: product10
  },
  {
    id: 49,
    name: "Ice cream 5",
    price: 350,
    image: product10
  }
]


export const appetizersItem = [
  {
    id: 1,
    category: "Appetizer",
    name: "Appetizer 1",
    price: 250,
    image: product1
  },
  {
    id: 2,
    name: "Appetizer 2",
    price: 300,
    image: product1
  },
  {
    id: 3,
    name: "Appetizer 3",
    price: 350,
    image: product1
  },
  {
    id: 4,
    name: "Appetizer 4",
    price: 100,
    image: product1
  },
  {
    id: 5,
    name: "Appetizer 5",
    price: 120,
    image: product1
  },
  {
    id: 6,
    name: "Appetizer 6",
    price: 220,
    image: product1
  }
];

export const beverageItem = [
  {
    id: 1,
    name: "Beverage 1",
    price: 400,
    image: product2
  },
  {
    id: 2,
    name: "Beverage 2",
    price: 350,
    image: product2
  },
  {
    id: 3,
    name: "Beverage 3",
    price: 450,
    image: product2
  },
  {
    id: 4,
    name: "Beverage 4",
    price: 180,
    image: product2
  },
  {
    id: 5,
    name: "Beverage 5",
    price: 300,
    image: product2
  },
  {
    id: 6,
    name: "Beverage 6",
    price: 500,
    image: product2
  }
];


export const dessertItem = [
  {
    id: 1,
    name: "Dessert 1",
    price: 400,
    image: product3
  },
  {
    id: 2,
    name: "Dessert 2",
    price: 350,
    image: product3
  },
  {
    id: 3,
    name: "Dessert 3",
    price: 450,
    image: product3
  },
  {
    id: 4,
    name: "Dessert 4",
    price: 180,
    image: product3
  }
];


export const mainCourseItem = [
  {
    id: 1,
    name: "Main Course 1",
    price: 400,
    image: product4
  },
  {
    id: 2,
    name: "Main Course 2",
    price: 350,
    image: product4
  },
  {
    id: 3,
    name: "Main Course 3",
    price: 450,
    image: product4
  },
  {
    id: 4,
    name: "Main Course 4",
    price: 180,
    image: product4
  },
  {
    id: 5,
    name: "Main Course 5",
    price: 300,
    image: product4
  }
];

export const saladItem = [
  {
    id: 1,
    name: "Salad 1",
    price: 50,
    image: product5
  },
  {
    id: 2,
    name: "Salad 2",
    price: 80,
    image: product5
  },
  {
    id: 3,
    name: "Salad 3",
    price: 120,
    image: product5
  }
];

export const soupItem = [
  {
    id: 1,
    name: "Soup 1",
    price: 120,
    image: product6
  },
  {
    id: 2,
    name: "Soup 2",
    price: 130,
    image: product6
  },
  {
    id: 3,
    name: "Soup 3",
    price: 140,
    image: product6
  },
  {
    id: 4,
    name: "Soup 4",
    price: 160,
    image: product6
  },
  {
    id: 5,
    name: "Soup 5",
    price: 150,
    image: product6
  },
  {
    id: 6,
    name: "Soup 6",
    price: 110,
    image: product6
  }
];

export const pizzaItem = [
  {
    id: 1,
    name: "Pizza 1",
    price: 100,
    image: product7
  },
  {
    id: 2,
    name: "Pizza 2",
    price: 150,
    image: product7
  },
  {
    id: 3,
    name: "Pizza 3",
    price: 250,
    image: product7
  },
  {
    id: 4,
    name: "Pizza 4",
    price: 180,
    image: product7
  }
];


export const coffeeItem = [
  {
    id: 1,
    name: "Coffee 1",
    price: 200,
    image: product8
  },
  {
    id: 2,
    name: "Coffee 2",
    price: 250,
    image: product8
  },
  {
    id: 3,
    name: "Coffee 3",
    price: 150,
    image: product8
  },
  {
    id: 4,
    name: "Coffee 4",
    price: 300,
    image: product8
  },
  {
    id: 5,
    name: "Coffee 5",
    price: 350,
    image: product8
  }
];

export const burgerItem = [
  {
    id: 1,
    name: "Burger 1",
    price: 200,
    image: product9
  },
  {
    id: 2,
    name: "Burger 2",
    price: 250,
    image: product9
  },
  {
    id: 3,
    name: "Burger 3",
    price: 150,
    image: product9
  },
  {
    id: 4,
    name: "Burger 4",
    price: 300,
    image: product9
  },
  {
    id: 5,
    name: "burger 5",
    price: 350,
    image: product9
  }
];

export const icecreamItem = [
  {
    id: 1,
    name: "Ice cream 1",
    price: 200,
    image: product10
  },
  {
    id: 2,
    name: "Ice cream 2",
    price: 250,
    image: product10
  },
  {
    id: 3,
    name: "Ice cream 3",
    price: 150,
    image: product10
  },
  {
    id: 4,
    name: "Ice cream 4",
    price: 300,
    image: product10
  },
  {
    id: 5,
    name: "Ice cream 5",
    price: 350,
    image: product10
  }
];


export const items = [
  { id: 1, name: "All Dishes" , items: allDishes },
  { id: 2, name: "Appetizers" , items: appetizersItem },
  { id: 3, name: "Main Courses", items: mainCourseItem },
  { id: 4, name: "Beverages" , items: beverageItem },
  { id: 5, name: "Soups" , items: soupItem },
  { id: 6, name: "Desserts", items: dessertItem },
  { id: 7, name: "Salads", items: saladItem },
  { id: 8, name: "Pizza", items: pizzaItem},
  { id: 9, name: "Coffee", items: coffeeItem},
  { id: 10, name: "Burger", items: burgerItem},
  { id: 11, name: "Ice Cream", items: icecreamItem}
];


export const tables = [
  { id: 1, name: "Table 1", status: "Booked", initial: "AM", seats: 4 },
  { id: 2, name: "Table 2", status: "Available", initial: "MB", seats: 6 },
  { id: 3, name: "Table 3", status: "Booked", initial: "JS", seats: 2 },
  { id: 4, name: "Table 4", status: "Available", initial: "HR", seats: 4 },
  { id: 5, name: "Table 5", status: "Booked", initial: "PL", seats: 3 },
  { id: 6, name: "Table 6", status: "Available", initial: "RT", seats: 4 },
  { id: 7, name: "Table 7", status: "Booked", initial: "LC", seats: 5 },
  { id: 8, name: "Table 8", status: "Available", initial: "DP", seats: 5 },
  { id: 9, name: "Table 9", status: "Booked", initial: "NK", seats: 6 },
  { id: 10, name: "Table 10", status: "Available", initial: "SB", seats: 6 },
  { id: 11, name: "Table 11", status: "Booked", initial: "GT", seats: 4 },
  { id: 12, name: "Table 12", status: "Available", initial: "JS", seats: 6 },
  { id: 13, name: "Table 13", status: "Booked", initial: "EK", seats: 2 },
  { id: 14, name: "Table 14", status: "Available", initial: "QN", seats: 6 },
  { id: 15, name: "Table 15", status: "Booked", initial: "TW", seats: 3 }
];



export const orders = [
  {
    id: 1,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 2,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 3,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 4,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 5,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 6,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 7,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  },
  {
    id: 8,
    item:"Ice cream 1",
    quantity: 1,
    amount: 400,
    status: "Pending"
  }
]