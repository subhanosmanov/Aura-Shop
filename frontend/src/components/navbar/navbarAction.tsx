import { getMeProfile } from "@/services/auth/getMeProfile";
import Link from "next/link";
import NavbarMenu from "./navbarMenu";

export default async function NavbarAction() {
    console.log("yenidennnnn yeniden")
    const { user } = await getMeProfile();
    return (
        user ?
            (
                <div className="flex items-center gap-4">
                    <Link className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm" href="/profile">Profil</Link>
                    <Link className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm" href="/basket">Sebetim</Link>
                    <NavbarMenu />
                </div>
            )
            : (<div className="flex items-center gap-3">
                <a href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
                    Daxil Ol
                </a>
                <a href="/register" className="px-4 py-2 border rounded-lg text-sm">
                    Qeydiyyat
                </a>
                <NavbarMenu />
            </div>)
    )
}
