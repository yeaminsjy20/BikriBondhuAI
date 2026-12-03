# Bikri Bondhu

**চ্যাট থেকে চালান — from chat to invoice.**

[Open the live app](https://bikribondhuai-public.vercel.app)

Bikri Bondhu is a Bangla- and English-friendly AI-assisted commerce workspace for small businesses and social-commerce sellers in Bangladesh. Its goal is to reduce the manual work and avoidable mistakes involved in managing customer chats, orders, payments, stock, and delivery.

## What you can explore

- Turn customer messages in a unified inbox into review-ready draft orders.
- Follow orders through inventory, payment verification, and courier workflows.
- Review sales, customers, and reseller activity from one dashboard.
- Explore AI-assisted Bangla and English marketing content, a seller knowledge base, and editable customer and seller memory.
- Use the Golden Path demo to see an example journey from incoming message to delivery.

The live app is a demo using synthetic data. Its workflows illustrate the product experience and do not process real customer orders, payments, or shipments.





# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
