"use client";

import { GetCategories } from "@/services/category/getCategories";
import { Category } from "@/types/Category";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SidebarSkeleton } from "./sidebarSkeleton";

interface SidebarProps {
    menuToggle: () => void;
}

export default function Sidebar({ menuToggle }: SidebarProps) {

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        async function getData() {
            try {
                const res = await GetCategories();
                setCategories(res.categories);
            } catch (error: any) {
                setError(error.message || "Xəta baş verdi");
            } finally { setLoading(false) }
        }
        getData();
    }, []);

    return (
        <div className="w-[50%] bg-amber-500 relative">
            <div
                className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                onClick={menuToggle}
            />

            <div className="fixed z-50 bg-white left-0 top-0 w-[60%] h-screen md:w-[40%] lg:w-[280px] border-r border-amber-200 shadow-xl flex flex-col">
                <div className="h-16 px-5 flex items-center justify-between border-b border-gray-200 bg-amber-50/70">
                    <h2 className="text-base font-bold tracking-wide text-gray-900">
                        Kateqoriyalar
                    </h2>

                    <button
                        type="button"
                        onClick={menuToggle}
                        aria-label="Menyunu bağla"
                        className="w-7 h-7 flex items-center justify-center rounded-md text-gray-600 bg-gray-100 hover:bg-amber-500 hover:text-white transition-colors cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
                    <Link 
                    href="/" 
                    onClick={menuToggle}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium 
                    transition-colors bg-amber-500 text-white`}>Ana Səhifə</Link>
                    {loading ? <SidebarSkeleton /> :
                        categories.map((category: Category) => (
                            <Link
                                key={category._id}
                                onClick={menuToggle}
                                href={"/category/" + category.slug}
                                className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-gray-700 hover:bg-amber-50 hover:text-amber-700"`}
                            >
                                <span>{category.name}</span>
                                <span className="text-xs opacity-60">→</span>
                            </Link>
                        ))
                    }
                </nav>
            </div>
        </div>
    );
}