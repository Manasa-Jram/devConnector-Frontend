import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-dark text-white text-center py-3">
      <p>Copyright &copy; {year} My App. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

//Whenevr we want to hold the html content -> Intead of div use fragment it saves the unnecessary traversals
