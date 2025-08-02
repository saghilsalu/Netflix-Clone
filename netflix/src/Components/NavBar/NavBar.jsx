import React from 'react'
import "./NavBar.css"
function NavBar() {
  return (
    <div className='navBar'>
        <img className='logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png" alt="Netflix Logo" />
        <div className="elements">


        <a className='left ele' href=''>Home</a>
        <a className='left ele' href=''>TV Shows</a>
        <a className='left ele' href=''>Movies</a>
        <a className='left ele' href=''>Games</a>
        <a className='left ele' href=''>News & Popular</a>
        <a className='left ele' href=''>MyList</a>
        </div>
        

        <img className='avatar right' src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Avatar" />

    </div>
  )
}

export default NavBar