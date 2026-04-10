import type { Dish } from '../types';

export const DishRepository = {
  getMenu(): Dish[] {
    return [
      {
        id: 'tacos_al_pastor',
        name: 'Tacos al Pastor',
        description: 'Tortilla de maíz, cerdo adobado, piña, cebolla y cilantro.',
        priceMx: 65.0,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe_kBvCnDFrHm3N6eMKr5a2ZKkTZn8B3qY7g&s',
      },
      {
        id: 'quesadilla',
        name: 'Quesadilla',
        description: 'Queso Oaxaca derretido, opcional con flor de calabaza o champiñón.',
        priceMx: 55.0,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjA0tJsz5AyDzWbHBk5MZeB5P48cy-sAcc2A&s',
      },
      {
        id: 'hamburguesa',
        name: 'Hamburguesa Clásica',
        description: 'Res, queso, lechuga, jitomate, cebolla y papas a la francesa.',
        priceMx: 110.0,
        image: 'https://assets.biggreenegg.eu/app/uploads/2019/03/28145521/topimage-classic-hamburger-2019m04-800x534.jpg',
      },
      {
        id: 'ensalada',
        name: 'Ensalada Fresca',
        description: 'Mix de hojas verdes, aderezo de limón, aguacate y semillas.',
        priceMx: 90.0,
        image: 'https://www.tamingtwins.com/wp-content/uploads/2025/07/Greek-Salad-4.jpg',
      },
      {
        id: 'frijoles_puercos',
        name: 'Frijoles puercos',
        description: 'Frijoles puercos.',
        priceMx: 100.0,
        image: 'https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/49C9A888-1B2B-49CA-94F6-232460B50C48/Derivates/2763D5BC-6E09-48A2-8FE8-9C368C181EC5.jpg',
      },
      {
        id: 'pizza',
        name: 'Pizza',
        description: 'Picsa picsa.',
        priceMx: 100.0,
        image: 'https://wp-cdn.typhur.com/wp-content/uploads/2025/01/homemade-pizza-in-air-fryer.jpg',
      },
    ];
  },

  getById(id: string): Dish | undefined {
    return this.getMenu().find((d) => d.id === id);
  },
};
