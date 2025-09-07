import React from "react";

// import FoodIcon from "../../assets/icon/food";
// import By from "../../assets/icon/By";
// import Calendar from "../../assets/icon/calendar";
// import RightIcon from "../../assets/icon/Right";
import { Link } from "react-router-dom";
import SearchIcon from "../../assets/icons/searchIcon";
import FoodIcon from "../../assets/icons/FoodIcon";
import By from "../../assets/icons/ByIcon";
import Calendar from "../../assets/icons/CalendarIcon";
import RightIcon from "../../assets/icons/RightIcon";
import HomeIcon from "../../assets/icons/HomeIcon";

function Blog() {
  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <p style={{ display: "flex", alignItems: "center" }}>
                  <HomeIcon />
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {"> "}
                </p>
                <p className="show-linkname">Blog</p>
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
              <div className="popular">
                <h2>Popular Tag</h2>
                <div className="popular_btn">
                  <button>Healthy</button>
                  <button>Low fat</button>
                  <button>Vegetarian</button>
                </div>
                <div className="popular_btn">
                  <button>Kid foods</button>
                  <button>Vitamins</button>
                  <button>Snacks</button>
                </div>
                <div className="popular_btn">
                  <button>Meat</button>
                  <button>Launch</button>
                  <button>Dinner</button>
                </div>
              </div>
              <div className="library_recently">
                <h2>Recently Added</h2>
                <div className="library_recently-item">
                  <img src="/pechchi.jpg" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/mandarin.jpg" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
                <div className="library_recently-item">
                  <img src="/kishmish.jpg" alt="img" />
                  <div className="recently_item">
                    <h3>The Garden Primer</h3>
                    <span className="texxttt">Educational Guides</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="blog_right">
              <div className="right-wrap">
                <div className="blog_right-item">
                  <img className="limon-img" src="/limon.jpg" alt="img" />
                  <div className="blog_position">
                    <p>18</p>
                    <span>NOV</span>
                  </div>
                  <div className="blog_right-text">
                    <div className="blog_right-text_item">
                      <FoodIcon />
                      <span>Food</span>
                    </div>
                    <div className="blog_right-text_item">
                      <By />
                      <span>By Admin</span>
                    </div>
                    <div className="blog_right-text_item">
                      <Calendar />
                      <span>Apr 25, 2021</span>
                    </div>
                  </div>
                  <div className="blog_right-title">
                    <h3>
                      Curabitur porttitor orci eget neque accumsan venenatis.
                      Nunc fermentum.
                    </h3>
                    <Link to={"/blog/single-blog"}>
                      <div className="blog_right-btn">
                        <span>Read More</span>
                        <RightIcon />
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="blog_right-item">
                  <img className="limon-img" src="/lamplimon.png" alt="img" />
                  <div className="blog_position">
                    <p>18</p>
                    <span>NOV</span>
                  </div>
                  <div className="blog_right-text">
                    <div className="blog_right-text_item">
                      <FoodIcon />
                      <span>Food</span>
                    </div>
                    <div className="blog_right-text_item">
                      <By />
                      <span>By Admin</span>
                    </div>
                    <div className="blog_right-text_item">
                      <Calendar />
                      <span>Apr 25, 2021</span>
                    </div>
                  </div>
                  <div className="blog_right-title">
                    <h3>
                      Curabitur porttitor orci eget neque accumsan venenatis.
                      Nunc fermentum.
                    </h3>
                    <Link to={"/blog/single-blog"}>
                      <div className="blog_right-btn">
                        <span>Read More</span>
                        <RightIcon />
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="blog_right-item">
                  <img className="limon-img" src="/limon.jpg" alt="img" />
                  <div className="blog_position">
                    <p>18</p>
                    <span>NOV</span>
                  </div>
                  <div className="blog_right-text">
                    <div className="blog_right-text_item">
                      <FoodIcon />
                      <span>Food</span>
                    </div>
                    <div className="blog_right-text_item">
                      <By />
                      <span>By Admin</span>
                    </div>
                    <div className="blog_right-text_item">
                      <Calendar />
                      <span>Apr 25, 2021</span>
                    </div>
                  </div>
                  <div className="blog_right-title">
                    <h3>
                      Curabitur porttitor orci eget neque accumsan venenatis.
                      Nunc fermentum.
                    </h3>
                    <Link to={"/blog/single-blog"}>
                      <div className="blog_right-btn">
                        <span>Read More</span>
                        <RightIcon />
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="blog_right-item">
                  <img className="limon-img" src="/limon.jpg" alt="img" />
                  <div className="blog_position">
                    <p>18</p>
                    <span>NOV</span>
                  </div>
                  <div className="blog_right-text">
                    <div className="blog_right-text_item">
                      <FoodIcon />
                      <span>Food</span>
                    </div>
                    <div className="blog_right-text_item">
                      <By />
                      <span>By Admin</span>
                    </div>
                    <div className="blog_right-text_item">
                      <Calendar />
                      <span>Apr 25, 2021</span>
                    </div>
                  </div>

                  <div className="blog_right-title">
                    <h3>
                      Curabitur porttitor orci eget neque accumsan venenatis.
                      Nunc fermentum.
                    </h3>
                    <Link to={"/blog/single-blog"}>
                      <div className="blog_right-btn">
                        <span>Read More</span>
                        <RightIcon />
                      </div>
                    </Link>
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

export default Blog;
