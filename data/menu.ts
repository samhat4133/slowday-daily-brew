export const categories = ['All', 'Coffee', 'Iced', 'Tea', 'Bakery'] as const;
export type Category = (typeof categories)[number];
export type ProductCategory = Exclude<Category, 'All'>;
export type ProductArt = 'espresso' | 'latte' | 'iced' | 'tea' | 'pastry';
export interface MenuItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  price: number;
  size: string;
  ingredients: string[];
  color: string;
  art: ProductArt;
  accent: string;
  featured?: boolean;
  caffeine?: string;
}
export const menu: MenuItem[] = [
  {id:'flat-white',name:'Silk Flat White',tagline:'Small cup, big comfort.',description:'Double espresso softened by silky microfoam for a gentle, velvety finish.',category:'Coffee',price:1590,size:'240 ml',ingredients:['Double espresso','Fresh milk'],color:'sand',art:'latte',accent:'01',featured:true,caffeine:'High'},
  {id:'honey-latte',name:'Honey Oat Latte',tagline:'A little golden hour.',description:'Our signature oat latte warmed with floral honey and a pinch of cinnamon.',category:'Coffee',price:1890,size:'350 ml',ingredients:['Espresso','Oat milk','Honey','Cinnamon'],color:'honey',art:'latte',accent:'02',featured:true,caffeine:'Medium'},
  {id:'espresso',name:'The Daily Shot',tagline:'A very good beginning.',description:'An honest, syrupy double espresso with notes of dark chocolate and orange peel.',category:'Coffee',price:990,size:'60 ml',ingredients:['Fresh-ground Arabica espresso'],color:'clay',art:'espresso',accent:'03',caffeine:'High'},
  {id:'cappuccino',name:'Cloud Cappuccino',tagline:'Fluffy in all the right ways.',description:'Balanced espresso, steamed milk and thick foam dusted with cocoa.',category:'Coffee',price:1490,size:'280 ml',ingredients:['Espresso','Milk','Cocoa'],color:'cream',art:'latte',accent:'04',caffeine:'Medium'},
  {id:'iced-maple',name:'Iced Maple Drift',tagline:'Cool, calm, caramel.',description:'A slow iced latte with natural maple sweetness over crisp ice.',category:'Iced',price:1990,size:'400 ml',ingredients:['Espresso','Milk','Maple syrup','Ice'],color:'mint',art:'iced',accent:'05',featured:true,caffeine:'Medium'},
  {id:'cold-brew',name:'Midnight Cold Brew',tagline:'Bold without a rush.',description:'Coffee steeped cold for 16 hours, served deep, smooth and refreshing.',category:'Iced',price:1790,size:'350 ml',ingredients:['Cold-brew coffee','Filtered water','Ice'],color:'moss',art:'iced',accent:'06',caffeine:'High'},
  {id:'orange-tonic',name:'Orange Tonic Fizz',tagline:'A brighter kind of break.',description:'Espresso shaken into citrus tonic with fresh orange and plenty of ice.',category:'Iced',price:2190,size:'400 ml',ingredients:['Espresso','Tonic','Orange','Ice'],color:'peach',art:'iced',accent:'07',caffeine:'Medium'},
  {id:'matcha',name:'Garden Matcha',tagline:'Green is a good idea.',description:'Ceremonial-style matcha whisked with creamy oat milk.',category:'Tea',price:2090,size:'350 ml',ingredients:['Matcha powder','Oat milk'],color:'sage',art:'tea',accent:'08',caffeine:'Medium'},
  {id:'chamomile',name:'Sunday Chamomile',tagline:'The art of doing less.',description:'A calming cup of floral chamomile, gently infused with lemon.',category:'Tea',price:1290,size:'350 ml',ingredients:['Chamomile flowers','Lemon','Hot water'],color:'butter',art:'tea',accent:'09',caffeine:'None'},
  {id:'chai',name:'Cozy Spiced Chai',tagline:'A hug in a cup.',description:'Black tea slowly brewed with cardamom, ginger and cinnamon.',category:'Tea',price:1690,size:'350 ml',ingredients:['Black tea','Milk','Ginger','Cinnamon','Cardamom'],color:'rust',art:'tea',accent:'10',caffeine:'Low'},
  {id:'croissant',name:'Butter Days Croissant',tagline:'Layers of little joys.',description:'Flaky, buttery laminated pastry baked until golden and crisp.',category:'Bakery',price:1290,size:'1 piece',ingredients:['Wheat flour','Butter','Milk','Egg','Sugar'],color:'butter',art:'pastry',accent:'11',featured:true},
  {id:'banana',name:'Banana Bread Slice',tagline:'Homemade, every time.',description:'Soft banana loaf with toasted walnuts and a tender crumb.',category:'Bakery',price:1490,size:'1 slice',ingredients:['Banana','Flour','Walnuts','Egg','Butter'],color:'clay',art:'pastry',accent:'12'},
  {id:'cookie',name:'Brown Butter Cookie',tagline:'Not just one, probably.',description:'A thick, chewy cookie with browned butter and dark chocolate chunks.',category:'Bakery',price:990,size:'1 piece',ingredients:['Wheat flour','Brown butter','Dark chocolate','Egg'],color:'sand',art:'pastry',accent:'13'},
  {id:'cheesecake',name:'Vanilla Cloud Cake',tagline:'Stay for dessert.',description:'A light vanilla cheesecake with a delicate lemon finish.',category:'Bakery',price:2290,size:'1 slice',ingredients:['Cream cheese','Vanilla','Eggs','Biscuit base','Lemon'],color:'blush',art:'pastry',accent:'14'}
];
export const money = (price: number) => `${new Intl.NumberFormat('ru-RU').format(price)} ₸`;
export const validMenuIds = new Set(menu.map((m) => m.id));
