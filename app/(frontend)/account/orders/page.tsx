import React from "react";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { OrdersClient, type OrderListItem } from "@/components/account/OrdersClient";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const user = await getPayloadUser();
  if (!user) redirect("/login");

  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "orders",
    where: {
      or: [
        { owner: { equals: user.id } },
        { guestEmail: { contains: user.email } },
      ],
    },
    sort: "-createdAt",
    pagination: false,
    depth: 0,
    overrideAccess: true,
  });

  // guestEmail is stored as typed at checkout. `contains` is case-insensitive but also matches
  // longer addresses, so the exact check here is what keeps other customers' orders out.
  const email = user.email.toLowerCase();
  const orders = (docs as any[]).filter(
    (order) =>
      String(order.owner) === String(user.id) ||
      String(order.guestEmail ?? "").toLowerCase() === email
  );

  const orderItems: OrderListItem[] = orders.map((order) => ({
    id: String(order.orderNumber || order.id),
    date: order.createdAt
      ? new Date(order.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Unknown date",
    status: order.status || "pending",
    total: Number(order.total || 0),
    itemCount: Array.isArray(order.items)
      ? order.items.reduce(
          (acc: number, item: any) => acc + (item.quantity || 1),
          0
        )
      : 0,
  }));

  return <OrdersClient orders={orderItems} />;
}
