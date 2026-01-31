import React from "react";
import Header from "./Header";

function Home() {
  return (
    <>
      <Header
        title="Garden TSS"
        subtitle="reactJs UI Project"
      />
 
          
      <div className="about">
        <h2>Welcome</h2>
        
       This react project demostrate the use of components props and navigation using react router.
 <p>it is desgnedwith a clean and professional user interface  suitable for academic projects</p>.
        
      </div>
    </>
  );
}

export default Home;
