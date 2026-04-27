import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Header from "./Header";
import Routing from "../utils/Routing";


const Home = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main Area */}
      <div className="md:ml-64">
        <Navbar setOpen={setOpen} />
        <main className="p-4 sm:p-6">
          {/* <Header/> */}
          <Routing/>
        </main>
      </div>
      
    </div>
  );
};

export default Home;
