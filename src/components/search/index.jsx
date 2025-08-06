import React from 'react'

export default function Search() {
  return (
  <div className="search-overlay" id="search-overlay">
        {/*=======  close icon  =======*/}
        <span className="close-icon search-close-icon">
          <a href="javascript:void(0)" id="search-close-icon">
            <i className="ti-close" />
          </a>
        </span>
        {/*=======  End of close icon  =======*/}
        {/*=======  search overlay content  =======*/}
        <div className="search-overlay-content">
          <div className="input-box">
            <form action="index.html">
              <input type="search" placeholder="Search Products..." />
            </form>
          </div>
          <div className="search-hint">
            <span># Hit enter to search or ESC to close</span>
          </div>
        </div>
        {/*=======  End of search overlay content  =======*/}
      </div>
  )
}
