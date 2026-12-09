# Brightloop — Project Documentation

## 1. Purpose

Brightloop is a subscription management platform that helps businesses manage
customers, products, plans, subscriptions, invoices and payments from one place.

The goal is a simple, centralized interface for the complete subscription
lifecycle.

## 2. User Roles

- **Admin** — full access to the business dashboard and all management modules.
- **Staff** — operational access to assigned modules.
- **Customer** — access only to their own subscriptions, invoices and payments.

Permissions must be enforced by the backend and Supabase Row Level Security
(RLS), not only by hiding UI elements.

## 3. Core Modules

1. Dashboard
2. Authentication and user management
3. Customers
4. Products and variants
5. Subscription plans
6. Subscriptions
7. Invoices
8. Payments
9. Reports
10. Settings

## 4. Technology

- Next.js App Router, React and TypeScript
- Tailwind CSS v4
- shadcn/ui with Base UI, Lucide React
- Supabase PostgreSQL and Supabase Auth
- Zod and Recharts

## 5. Architecture

- **Frontend** — rendering, forms, tables, filters, dashboards, and loading,
  empty and error states.
- **Backend** — Next.js Server Actions and Route Handlers. Sensitive and
  privileged operations are validated on the server.
- **Database** — Supabase PostgreSQL with RLS policies restricting access by
  authenticated user and role.

UI, business logic and database operations are kept separate. Components do
not run raw database queries directly; access goes through dedicated data
modules.

## 6. Important Business Rules

### Subscriptions
- Validate status transitions on the server.
- Track start date, billing interval and next billing date.
- Do not assume recurring invoices are generated automatically unless a
  scheduler is implemented.

### Invoices
- Store line-item snapshots (description, quantity, price, tax at time of sale).
- Prevent duplicate invoices for the same subscription and billing period.

### Payments
- Support partial payments.
- Outstanding balance = invoice total − recorded payments.
- Mark an invoice paid only when the balance is zero.

### Money
- Use PostgreSQL `numeric` for monetary values.
- Avoid floating-point arithmetic for final billing calculations.

## 7. Security

- Never expose the Supabase service-role key in browser code.
- Enforce ownership through RLS.
- Validate all sensitive operations on the server.
- Never commit `.env.local`.

## 8. MVP Completion Criteria

- Users can authenticate.
- Role-based access is enforced.
- Admin can manage customers, products and plans.
- Subscriptions can be created and managed.
- Invoices can be generated and viewed.
- Payments can be recorded, including partial payments.
- Dashboard displays meaningful business data from Supabase.
- Production build succeeds.
