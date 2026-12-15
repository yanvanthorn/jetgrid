export type ProductCategorySlug =
    | 'airplane'
    | 'combat-aircraft'
    | 'drone'
    | 'armored-vehicle'
    | 'gun';

export interface User {
    id: number;
    name: string;
    email: string;
    organization: string | null;
    clearance_level: string;
    is_admin: boolean;
    email_verified_at: string | null;
    created_at: string;
}

export interface Category {
    id: number;
    name: string;
    slug: ProductCategorySlug;
    tagline: string;
    description: string;
    icon: string;
    image_url: string;
    products_count?: number;
}

export interface ProductSpecs {
    [key: string]: string;
}

export interface Product {
    id: number;
    category_id: number;
    category?: Category;
    name: string;
    slug: string;
    sku: string;
    manufacturer: string;
    origin_country: string;
    unit_price: number;
    stock_quantity: number;
    availability_status: 'in_stock' | 'made_to_order' | 'restricted';
    clearance_tier: string;
    summary: string;
    description: string;
    image_url: string;
    is_featured: boolean;
    specs: ProductSpecs;
    created_at: string;
}

export interface CartItem {
    id: number;
    product_id: number;
    quantity: number;
    product: Product;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number | null;
    product_name: string;
    product_sku: string;
    category_name: string;
    unit_price: number;
    quantity: number;
    subtotal: number;
    product?: Product | null;
}

export type OrderStatus =
    | 'pending_review'
    | 'approved'
    | 'in_production'
    | 'dispatched'
    | 'delivered'
    | 'cancelled';

export interface Order {
    id: number;
    order_number: string;
    user_id: number;
    user?: User;
    organization_name: string;
    contact_name: string;
    contact_email: string;
    clearance_reference: string;
    shipping_destination: string;
    payment_method: string;
    notes: string | null;
    status: OrderStatus;
    total_amount: number;
    items_count?: number;
    items?: OrderItem[];
    created_at: string;
    updated_at: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
}

export interface SharedProps {
    auth: {
        user: User | null;
    };
    cart: {
        count: number;
        total: number;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
    categories: Category[];
    [key: string]: unknown;
}
