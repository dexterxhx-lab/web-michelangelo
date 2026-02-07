import { Review, ReviewStats } from '@/types';

// Mock reviews data - In production, this would come from a database
export const reviews: Review[] = [
    // Pizza Pepperoni
    {
        id: 'rev-001',
        productId: 'pizza-pepperoni',
        userName: 'María González',
        rating: 5,
        comment: '¡La mejor pizza de pepperoni que he probado en Cartagena! El queso está perfectamente derretido y el pepperoni es de excelente calidad. Definitivamente volveré a pedir.',
        date: '2026-01-28T19:30:00Z',
        verified: true,
        helpful: 12
    },
    {
        id: 'rev-002',
        productId: 'pizza-pepperoni',
        userName: 'Carlos Rodríguez',
        rating: 5,
        comment: 'Pedí la familiar y alcanzó perfecto para 4 personas. Llegó caliente y el sabor es increíble. 100% recomendada.',
        date: '2026-01-27T20:15:00Z',
        verified: true,
        helpful: 8
    },
    {
        id: 'rev-003',
        productId: 'pizza-pepperoni',
        userName: 'Ana Martínez',
        rating: 4,
        comment: 'Muy buena pizza, solo que me hubiera gustado un poco más de pepperoni. Pero el sabor es excelente.',
        date: '2026-01-25T18:45:00Z',
        verified: true,
        helpful: 5
    },

    // Pizza Hawaiana
    {
        id: 'rev-004',
        productId: 'pizza-hawaiana',
        userName: 'Luis Hernández',
        rating: 5,
        comment: 'La combinación perfecta de dulce y salado. La piña está fresca y el jamón es de primera. Mi favorita sin duda.',
        date: '2026-01-29T21:00:00Z',
        verified: true,
        helpful: 15
    },
    {
        id: 'rev-005',
        productId: 'pizza-hawaiana',
        userName: 'Patricia Silva',
        rating: 5,
        comment: 'Llevo años pidiendo hawaiana en diferentes lugares y esta es la mejor. El equilibrio de sabores es perfecto.',
        date: '2026-01-26T19:20:00Z',
        verified: true,
        helpful: 9
    },

    // Lasagna de Carne
    {
        id: 'rev-006',
        productId: 'lasagna-carne',
        userName: 'Roberto Díaz',
        rating: 5,
        comment: 'Sabe exactamente como la lasagna que hacía mi abuela italiana. La salsa bolognesa tiene un sabor increíble, se nota que la cocinan con tiempo y amor.',
        date: '2026-01-28T20:30:00Z',
        verified: true,
        helpful: 18
    },
    {
        id: 'rev-007',
        productId: 'lasagna-carne',
        userName: 'Isabella Rossi',
        rating: 5,
        comment: 'Como italiana, puedo decir que esta lasagna es auténtica. ¡Bravissimo!',
        date: '2026-01-24T19:00:00Z',
        verified: true,
        helpful: 22
    },

    // Pasta Carbonara
    {
        id: 'rev-008',
        productId: 'pasta-carbonara',
        userName: 'Andrés López',
        rating: 5,
        comment: 'La carbonara más cremosa que he probado. La tocineta está perfectamente crujiente y el parmesano fresco hace toda la diferencia.',
        date: '2026-01-27T21:15:00Z',
        verified: true,
        helpful: 11
    },
    {
        id: 'rev-009',
        productId: 'pasta-carbonara',
        userName: 'Sofía Ramírez',
        rating: 4,
        comment: 'Deliciosa, aunque me gustaría que la porción fuera un poco más grande. Pero el sabor es espectacular.',
        date: '2026-01-26T20:00:00Z',
        verified: true,
        helpful: 6
    },

    // Pizza April O'Neil
    {
        id: 'rev-010',
        productId: 'pizza-april-oneil',
        userName: 'Fernando Castro',
        rating: 5,
        comment: 'Si te gustan los mariscos, esta pizza es un MUST. Los camarones son frescos, el pulpo tierno y los mejillones deliciosos. Vale cada peso.',
        date: '2026-01-29T22:00:00Z',
        verified: true,
        helpful: 20
    },
    {
        id: 'rev-011',
        productId: 'pizza-april-oneil',
        userName: 'Valentina Torres',
        rating: 5,
        comment: 'La pizza más gourmet que he probado en Cartagena. Los ingredientes son de primera calidad y se nota. Perfecta para una ocasión especial.',
        date: '2026-01-28T21:30:00Z',
        verified: true,
        helpful: 16
    },

    // Pizza Michelangelo
    {
        id: 'rev-012',
        productId: 'pizza-michelangelo',
        userName: 'Diego Morales',
        rating: 5,
        comment: 'La pizza insignia del restaurante y se entiende por qué. Tiene de todo y cada ingrediente se siente. Generosa en tamaño y sabor.',
        date: '2026-01-30T19:45:00Z',
        verified: true,
        helpful: 25
    },
    {
        id: 'rev-013',
        productId: 'pizza-michelangelo',
        userName: 'Camila Vargas',
        rating: 5,
        comment: 'Pedimos esta para compartir en familia y todos quedaron encantados. Es la combinación perfecta de carnes y vegetales.',
        date: '2026-01-27T20:30:00Z',
        verified: true,
        helpful: 14
    },

    // Menú Ejecutivo
    {
        id: 'rev-014',
        productId: 'menu-pechuga-grille',
        userName: 'Javier Ruiz',
        rating: 5,
        comment: 'Excelente opción para el almuerzo. La pechuga está jugosa, las porciones son generosas y todo por un precio muy razonable. Lo pido casi todos los días.',
        date: '2026-01-29T13:30:00Z',
        verified: true,
        helpful: 10
    },
    {
        id: 'rev-015',
        productId: 'menu-pechuga-grille',
        userName: 'Laura Mendoza',
        rating: 4,
        comment: 'Muy bueno y completo. La sopa del día siempre está deliciosa. Solo le daría más variedad a las ensaladas.',
        date: '2026-01-28T13:00:00Z',
        verified: true,
        helpful: 7
    }
];

// Helper function to get reviews for a specific product
export function getProductReviews(productId: string): Review[] {
    return reviews.filter(review => review.productId === productId);
}

// Helper function to calculate review stats
export function getReviewStats(productId: string): ReviewStats {
    const productReviews = getProductReviews(productId);

    if (productReviews.length === 0) {
        return {
            averageRating: 0,
            totalReviews: 0,
            ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
        };
    }

    const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / productReviews.length;

    const ratingDistribution = productReviews.reduce((dist, review) => {
        dist[review.rating as keyof typeof dist]++;
        return dist;
    }, { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });

    return {
        averageRating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
        totalReviews: productReviews.length,
        ratingDistribution
    };
}

// Helper function to get all reviews stats (for popular products)
export function getAllReviewsStats(): Map<string, ReviewStats> {
    const statsMap = new Map<string, ReviewStats>();
    const uniqueProductIds = [...new Set(reviews.map(r => r.productId))];

    uniqueProductIds.forEach(productId => {
        statsMap.set(productId, getReviewStats(productId));
    });

    return statsMap;
}
