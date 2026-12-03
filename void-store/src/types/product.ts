export type ProductCategory =
| 't-shirt'
| 'hoodie'
| 'jacket'
| 'sweatshirt';

export type ProductSize = 
| 'XS'
| 'S'
| 'M'
| 'L'
| 'XL';

export interface Product {
    id: number;
    name: string;
    price: number;
    category: ProductCategory;
    sizes: ProductSize[];
    color: string;
    description: string;
    modelPath: string;
    inStock: boolean;
}