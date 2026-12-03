"use client"

import { logout } from '@/services/auth/logout';
import { RemoveUser } from '@/services/auth/removeUser';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ProfileActions() {
    const router = useRouter();

    const [isLogout, setIsLogout] = useState<boolean>(false);
    const [logoutError, setLogoutError] = useState<String>("");

    const [isRemoveProfile, setIsRemoveProfile] = useState<boolean>(false);
    const [removeProfileError, setRemoveProfileError] = useState<string>("");

    // Hesabı tamamilə silmək üçündürsə:
    async function handleDeleteAccount() {
        try {
            setIsRemoveProfile(true);
            await RemoveUser();
            router.refresh();
            router.push('/login');
        } catch (error: any) {
            setRemoveProfileError(error.message || 'Hesab silinən zaman xəta baş verdi');
        } finally {
            setIsRemoveProfile(false);
        }
    }

    // Əgər sadəcə sistemdən çıxış etmək (logout) istəyirsinizsə:
    async function handleLogout() {
        try {
            setIsLogout(true);
            const isSuccess = await logout();
            if (isSuccess) {
                router.refresh();
                router.push("/login");
            }
        } catch (error: any) {
            setLogoutError(error.message || 'Hesabdan çıxış zamanı xəta baş verdi');
        } finally {
            setIsLogout(false);
        }
    }

    return (
        <div className="mt-6 flex flex-col gap-3">
            {logoutError && (
                <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
                    {logoutError}
                </div>
            )}
            <button
                disabled={isLogout}
                onClick={handleLogout}
                className="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition cursor-pointer"
            >
                {isLogout ? "Çıxılır.." : "Çıxış Et"}
            </button>

            {removeProfileError && (
                <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
                    {removeProfileError}
                </div>
            )}

            <button
                disabled={isRemoveProfile}
                onClick={handleDeleteAccount}
                className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition cursor-pointer"
            >
                {isRemoveProfile ? "Silinir.." : "Hesabı Sil"}
            </button>
        </div>
    )
};