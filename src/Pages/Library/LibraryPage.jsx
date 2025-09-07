import React from "react";
import SearchIcon from "../../assets/icons/searchIcon";
import SavedIcon from "../../assets/icons/SavedIcon";

function Library() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Library</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="library">
          <div className="library_wrap">
            <div className="library_left">
              <div className="search">
                <SearchIcon />
                <input type="text" placeholder="Search" />
              </div>
              <div className="hr"></div>
              <div className="library_cotegory">
                <h2>Top Categories</h2>
                <div className="library_cotegory-item">
                  <span>Educational Guides</span>
                  <span className="texxttt"> (134)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Reports & Analysis</span>
                  <span className="texxttt"> (150)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Practical Handbooks</span>
                  <span className="texxttt"> (54)</span>
                </div>
              </div>
              <div className="hr"></div>
              <div className="library_recently">
                <h2>Recently Added</h2>
                <div className="library_recently-item">
                  <img src="/primer.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/primer.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/primer.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="library_right">
              <div className="right-wrap">
                <div className="library_right-item">
                  <img src="/pdf.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Reports & Analysis</span>
                      <h3>Report 1</h3>
                    </div>
                    <button className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </button>
                  </div>
                </div>
                <div className="library_right-item">
                  <img src="/primer.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Educational Guides</span>
                      <h3>The Garden Primer</h3>
                    </div>
                    <div className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </div>
                  </div>
                </div>
                <div className="library_right-item">
                  <img src="/lively.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Educational Guides</span>
                      <h3>Life in the Garden</h3>
                    </div>
                    <div className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </div>
                  </div>
                </div>
                <div className="library_right-item">
                  <img src="/lively.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Educational Guides</span>
                      <h3>Life in the Garden</h3>
                    </div>

                    <div className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </div>
                  </div>
                </div>
                <div className="library_right-item">
                  <img src="/pdf.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Reports & Analysis</span>
                      <h3>Report 1</h3>
                    </div>
                    <div className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </div>
                  </div>
                </div>
                <div className="library_right-item">
                  <img src="/lively.png" alt="" />
                  <div className="right_item">
                    <div className="right_item-text">
                      <span className="texxttt"> Educational Guides</span>
                      <h3>Life in the Garden</h3>
                    </div>
                    <div className="right_item-item">
                      <SavedIcon className="down-icon" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="pagination-numbers">
                <button className="prev">{"<"}</button>
                <div className="numbers">
                  <span>1</span>
                  <p>2</p>
                  <p>3</p>
                  <p>4</p>
                  <p>5</p>
                  <p>...</p>
                  <p>21</p>
                </div>
                <button className="next">{">"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Library;
