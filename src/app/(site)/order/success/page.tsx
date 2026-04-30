import { OrderSuccessContent } from "@/components/order-success-content";

type Props = {
  searchParams: Promise<{ orderId?: string }>;
};

export default async function OrderSuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  const orderId = params.orderId ?? "";

  return <OrderSuccessContent orderId={orderId} />;
}
