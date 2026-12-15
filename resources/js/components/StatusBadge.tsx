import { Badge } from '@/components/ui/badge';
import type { OrderStatus, Product } from '@/types';

const AVAILABILITY_MAP: Record<
    Product['availability_status'],
    { label: string; variant: 'success' | 'amber' | 'tactical' }
> = {
    in_stock: { label: 'Ready Stock', variant: 'success' },
    made_to_order: { label: 'Made to Order', variant: 'amber' },
    restricted: { label: 'FMS Restricted', variant: 'tactical' },
};

const ORDER_STATUS_MAP: Record<
    OrderStatus,
    { label: string; variant: 'amber' | 'tactical' | 'secondary' | 'success' | 'destructive' }
> = {
    pending_review: { label: 'Pending Review', variant: 'amber' },
    approved: { label: 'Clearance Approved', variant: 'tactical' },
    in_production: { label: 'In Production', variant: 'secondary' },
    dispatched: { label: 'Dispatched', variant: 'tactical' },
    delivered: { label: 'Delivered', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'destructive' },
};

export function AvailabilityBadge({
    status,
}: {
    status: Product['availability_status'];
}) {
    const config = AVAILABILITY_MAP[status] ?? {
        label: status,
        variant: 'secondary' as const,
    };

    return <Badge variant={config.variant}>{config.label}</Badge>;
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
    const config = ORDER_STATUS_MAP[status] ?? {
        label: status,
        variant: 'secondary' as const,
    };

    return <Badge variant={config.variant}>{config.label}</Badge>;
}
