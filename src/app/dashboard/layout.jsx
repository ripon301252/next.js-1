import Link from "next/link";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-12 gap-5 min-h-screen">
      
      <div className="col-span-3 border-r-2">
        <Link href={`/`} className="text-lg font-semibold">🎫Dev-Story</Link>
        {/* <h2 className=" text-3xl">Navigation</h2> */}
        <div className="flex flex-col my-3 gap-5">
          <Link
            className="py-2 px-4 bg-gray-800 mr-5 rounded"
            href={`/dashboard/my-profile`}
          >
            My Profile
          </Link>
          <Link
            className="py-2 px-4 bg-gray-800 mr-5 rounded"
            href={`/dashboard/add-story`}
          >
            Add Story
          </Link>
          <Link
            className="py-2 px-4 bg-gray-800 mr-5 rounded"
            href={`/dashboard/settings`}
          >
            Settings
          </Link>
        </div>
      </div>
      <div className="col-span-9">
        Dashboard
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
