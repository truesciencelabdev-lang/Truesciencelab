import type { CollectionConfig } from 'payload'
import { sql } from '@payloadcms/db-postgres/drizzle'

export const PayoutRequests: CollectionConfig = {
  slug: 'payout-requests',
  admin: { group: 'Affiliates', defaultColumns: ['affiliate', 'amount', 'payoutMethod', 'status', 'createdAt'], description: 'Payout requests submitted by affiliates from their dashboard.', },
  access: {
    read: async ({ req }) => {
      const { user, payload } = req
      if (!user) return false
      if (user.role && ['admin', 'staff'].includes(user.role as string)) return true

      try {
        const userAffiliates = await payload.find({
          collection: 'affiliates',
          where: { user: { equals: user.id } },
          limit: 100,
          overrideAccess: true,
        })
        const affiliateIds = userAffiliates.docs.map((doc) => doc.id)

        return {
          affiliate: {
            in: affiliateIds.length > 0 ? affiliateIds : ['none'],
          },
        }
      } catch (e) {
        return false
      }
    },
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user?.role && ['admin', 'staff'].includes(user.role as string),
    delete: ({ req: { user } }) => !!user?.role && ['admin', 'staff'].includes(user.role as string),
  },
  fields: [
    { name: 'affiliate', type: 'relationship', relationTo: 'affiliates', required: true, index: true },
    { name: 'amount', type: 'number', required: true, admin: { description: 'Amount requested in dollars' } },
    {
      name: 'payoutMethod',
      type: 'select',
      options: [
        { label: 'PayPal', value: 'paypal' },
        { label: 'Bank transfer (ACH)', value: 'bank_transfer' },
        { label: 'Crypto (USDC / USDT)', value: 'crypto' },
      ],
      required: true,
    },
    {
      name: 'payoutDetails',
      type: 'text',
      required: true,
      admin: { description: 'PayPal email, bank details or wallet address' },
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'approved', 'paid', 'rejected'],
      defaultValue: 'pending',
      required: true,
    },
    { name: 'processedAt', type: 'date', admin: { readOnly: true } },
    { name: 'processedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'adminNotes', type: 'textarea' },
    { name: 'rejectionReason', type: 'textarea' },
  ],
  hooks: {
    afterChange: [
      // Marking a request "paid" moves the money from the affiliate's approved balance to paid so far.
      // Working from the difference also puts it back if the status is changed away from "paid" again.
      async ({ doc, previousDoc, req }) => {
        const paidAmount = (d: any) => (d?.status === 'paid' ? Number(d.amount) || 0 : 0)
        const delta = paidAmount(doc) - paidAmount(previousDoc)
        if (!delta) return doc
        const affiliateId = typeof doc.affiliate === 'object' ? doc.affiliate.id : doc.affiliate
        // Same transaction as the status change, so the two can't get out of step.
        const adapter = req.payload.db as any
        const db = adapter.sessions?.[String(await req.transactionID)]?.db ?? adapter.drizzle
        await db.execute(sql`
          UPDATE affiliates SET
            total_commission_approved = COALESCE(total_commission_approved, 0) - ${delta},
            total_commission_paid = COALESCE(total_commission_paid, 0) + ${delta}
          WHERE id = ${affiliateId}`)
        return doc
      },
    ],
  },
}
