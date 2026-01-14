import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("register", "routes/register.tsx"),
  route("logout", "routes/logout.tsx"),

  route("admin", "layouts/_admin.tsx", [
    index("routes/_admin/index.tsx"),
    
    route("products", "routes/_admin/products/layout.tsx", [
      index("routes/_admin/products/index.tsx"),
      route("new", "routes/_admin/products/new.tsx"),
      route(":productId/edit", "routes/_admin/products/$productId.edit.tsx"),
    ]),
    route("orders", "routes/_admin/orders.tsx"),
    route("orders/:orderId", "routes/_admin/orders/$orderId.tsx"),
    route("customers", "routes/_admin/customers.tsx"),
    route("customers/:customerId", "routes/_admin/customers/$customerId.tsx"),
  ]),

  route(undefined, "layouts/_protected.tsx", { id: "_protected" }, [
    route("dashboard/:petId?", "routes/_protected/dashboard.tsx", {}, [
      route("add_food", "routes/_protected/dashboard.add_food.tsx"),
      route("edit_food/:foodLogId", "routes/_protected/dashboard.edit_food.$foodLogId.tsx"),
    ]),
    route("pets/:petId/diet/request", "routes/_protected/pets.$petId.diet.request.tsx"),
    route("register_pet", "routes/_protected/register_pet.tsx"),
    route("store", "routes/_protected/store.tsx"),
    route("store/:productId", "routes/_protected/store.$productId.tsx"),
    route("cart", "routes/_protected/cart.tsx"),
    route("account", "routes/_protected/account.tsx"),
    route("pet/:petId", "routes/_protected/pet.$petId.tsx"),
  ]),
] satisfies RouteConfig;
