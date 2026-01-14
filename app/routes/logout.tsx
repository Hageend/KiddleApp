import { logout } from "../../server/auth.server";

export async function action() {
    return logout();
}