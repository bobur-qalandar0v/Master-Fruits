import React from "react";
import FoodIcon from "../../assets/icons/FoodIcon";
import By from "../../assets/icons/ByIcon";
import SearchIcon from "../../assets/icons/searchIcon";
import Calendar from "../../assets/icons/CalendarIcon";
import LatestNewsSection from "../OnlineShop/LatestNewsSection";
import HomeIcon from "../../assets/icons/HomeIcon";

function SingleBlog() {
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
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Blog
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    color: "#666666",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {">"}
                </p>
                <p className="show-linkname">Single Blog</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="library">
          <div className="library_wrap">
            <div className="blog_asd">
              <div className="blog_right-item">
                <img
                  className="kasilgan-img"
                  src="/kasliganLimon.jpg"
                  alt="img"
                />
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
                  <h1>
                    Maecenas tempor urna sed quam mollis, a placerat dui
                    fringill Suspendisse.
                  </h1>
                  <h3>
                    Maecenas lacinia felis nec placerat sollicitudin. Quisque
                    placerat dolor at scelerisque imperdiet. Phasellus tristique
                    felis dolor.
                  </h3>
                  <p>
                    Maecenas elementum in risus sed condimentum. Duis convallis
                    ante ac tempus maximus. Fusce malesuada sed velit ut dictum.
                    Morbi faucibus vitae orci at euismod. Integer auctor augue
                    in erat vehicula, quis fermentum ex finibus.
                  </p>
                  <p>
                    Mauris pretium elit a dui pulvinar, in ornare sapien
                    euismod. Nullam interdum nisl ante, id feugiat quam euismod
                    commodo. Sed ultrices lectus ut iaculis rhoncus. Aenean non
                    dignissim justo, at fermentum turpis. Sed molestie, ligula
                    ut molestie ultrices, tellus ligula viverra neque, malesuada
                    consectetur diam sapien volutpat risus. Quisque eget tortor
                    lobortis, facilisis metus eu, elementum est. Nunc sit amet
                    erat quis ex convallis suscipit. ur ridiculus mus.
                  </p>
                </div>
              </div>
              <div className="blog_right asdf">
                <div className="blog_right-item ghj">
                  <img className="limonnn-img" src="/limonnn.jpg" alt="img" />
                </div>
                <div className="blog_right-item ghj">
                  <img className="limonnn-img" src="/limonn.jpg" alt="img" />
                </div>
              </div>
              <p className="blog-asd-subtitle subtitle-asdf">
                Sed dictum non nulla eu imperdiet. Duis elit libero, vulputate
                quis vehicula ut, vestibulum ut mauris. Nullam non felis varius
                dui rutrum rutrum in a nisi. Suspendisse elementum rutrum lorem
                sed luctus. Proin iaculis euismod metus non sollicitudin. Duis
                vel luctus lacus. Nullam faucibus iaculis convallis. In
                ullamcorper nibh ipsum, eget lacinia eros pulvinar a. Integer
                accumsan arcu nec faucibus ultricies.
              </p>
            </div>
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
          </div>
        </div>

        <LatestNewsSection />
      </div>
    </>
  );
}

export default SingleBlog;
