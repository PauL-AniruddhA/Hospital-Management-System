import React from 'react'
import PublicNavbar from '../Public_Layout/PublicNavbar'
import PublicTopBar from '../Public_Layout/PublicTopBar'
import PublicFooter from '../Public_Layout/PublicFooter';

function PublicHome({children}) {
  const isHomePage = location.pathname === "/";
  return (
    <>
      <header>
        <PublicTopBar/>
        <PublicNavbar/>
      </header>
        <main style={{paddingTop: isHomePage? 0 : "calc(var(--topbar-height) + var(--navbar-height))",}}>{children}</main>
      <footer><PublicFooter /></footer>
    </>
  );
}

export default PublicHome;