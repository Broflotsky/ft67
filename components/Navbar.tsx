"use client";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

function Navbar() {
  const { dataUser, logout } = useAuth();

  return (
    <div className="flex justify-evenly items-center h-[50px] bg-black text-white">
      <section>Image Logo</section>
      <section>
        <nav>
          <ul className="flex w-full gap-7">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/cart">Cart</Link>
            {dataUser ? (
              <div className="flex gap-2">
                <p>{dataUser.user.name}</p>
                <button className="cursor-pointer" onClick={() => logout()}>
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <Link href="/login">Iniciar sesión/Registrarse</Link>
            )}
          </ul>
        </nav>
      </section>
    </div>
  );
}

export default Navbar;
