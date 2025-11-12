import React from 'react'

const Header = ({count}) => {
  return (
    <header className="header">
      <h1>Your Todo List 🪄</h1>
      {/* Basic conditional for plural text */}
      {/* <p>{count} item{count !== 1 ? 's' : ''}</p> */}
    </header>
  )
}

export default Header
