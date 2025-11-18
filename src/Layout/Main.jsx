import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function () {
  return (
    <>
      <div className="h-screen flex flex-col  ">
        <div className="flex h-full items-center ">
          <aside className="h-full w-72 flex items-center justify-start flex-col gap-4 bg-gray-700 text-white font-bold">
            <div className="flex flex-col gap-10 mt-10">
              <div className=" hover:bg-gray-500 px-8 py-2">
                <Link to="/">Pepito</Link>
              </div>
              <div className=" hover:bg-gray-500 px-8 py-2">
                <Link to="/ajustes">Ajustes</Link>
              </div>
              <div className=" hover:bg-gray-500 px-8 py-2">
                <Link to="/mecanico">Mecanico</Link>
              </div>
            </div>
          </aside>
          <Outlet />
        </div>
      </div>
    </>
  );
}
