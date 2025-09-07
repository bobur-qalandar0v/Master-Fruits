import React from "react";
import { Link } from "react-router-dom";
import SearchIcon from "../../assets/icons/searchIcon";

function Recipes() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">Recipes</h1>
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
                  <span>Fresh Fruit</span>
                  <span className="texxttt"> (134)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Vegetables</span>
                  <span className="texxttt"> (150)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Cooking</span>
                  <span className="texxttt"> (54)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Snacks</span>
                  <span className="texxttt"> (47)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Beverages</span>
                  <span className="texxttt"> (43)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Beauty & Health</span>
                  <span className="texxttt"> (38)</span>
                </div>
                <div className="library_cotegory-item">
                  <span>Bread & Bakery</span>
                  <span className="texxttt"> (15)</span>
                </div>
              </div>
              <div className="hr"></div>

              <div className="library_recently">
                <h2>Recently Added</h2>
                <div className="library_recently-item">
                  <img src="/recipe1.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/recipe1.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/recipe1.png" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="recipe_right">
              <div className="right-wrap">
                <div className="recipe_right-item">
                  <img className="limon-img" src="/recipe1.png" alt="img" />

                  <div className="recipe_right-title">
                    <h2>White Chocolate & Passion...</h2>
                    <p>
                      These delicious scones are both sweet and zingy. Perfect
                      for afternoon tea!
                    </p>
                    <div className="recipe-wrap">
                      <p>15 min - easy prep</p>
                      <Link to={"/recipes-item"} className="view-recipe">
                        view recipe
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="recipe_right-item">
                  <img className="limon-img" src="/recipe2.png" alt="img" />

                  <div className="recipe_right-title">
                    <h2>Sweet & Spicy Salmon</h2>
                    <p>A salsa twist on a salmon salad with an added kick!</p>
                    <div className="recipe-wrap">
                      <p>15 min - easy prep</p>
                      <Link to={"/recipes-item"} className="view-recipe">
                        view recipe
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="recipe_right-item">
                  <img className="limon-img" src="/recipe1.png" alt="img" />

                  <div className="recipe_right-title">
                    <h2>White Chocolate & Passion...</h2>
                    <p>
                      These delicious scones are both sweet and zingy. Perfect
                      for afternoon tea!
                    </p>
                    <div className="recipe-wrap">
                      <p>15 min - easy prep</p>
                      <Link to={"/recipes-item"} className="view-recipe">
                        view recipe
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="recipe_right-item">
                  <img className="limon-img" src="/recipe2.png" alt="img" />

                  <div className="recipe_right-title">
                    <h2>Sweet & Spicy Salmon</h2>
                    <p>A salsa twist on a salmon salad with an added kick!</p>
                    <div className="recipe-wrap">
                      <p>15 min - easy prep</p>
                      <Link to={"/recipes-item"} className="view-recipe">
                        view recipe
                      </Link>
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

export default Recipes;
