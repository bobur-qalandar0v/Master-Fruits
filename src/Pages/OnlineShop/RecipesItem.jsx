import React, { useState } from "react";
import { selectimagesrecipe } from "../../constants/data";
import ReadMoreIcon from "../../assets/icons/ReadMoreIcon";

function RecipesItem() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const goUp = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? selectimages.length - 1 : prev - 1
    );
  };

  const goDown = () => {
    setSelectedIndex((prev) =>
      prev === selectimages.length - 1 ? 0 : prev + 1
    );
  };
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
        <div className="recipes-item">
          <div className="recipes-item-description">
            <div className="item-left">
              <div className="select-images">
                <button className="top-btn" onClick={goUp}>
                  <ReadMoreIcon />
                </button>
                <div className="images-wrap">
                  {selectimagesrecipe.map((item, index) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt="img"
                      onClick={() => setSelectedIndex(index)}
                      style={{
                        border:
                          selectedIndex === index
                            ? "1px solid #2da884"
                            : "none",
                        cursor: "pointer",
                      }}
                    />
                  ))}
                </div>
                <button className="bottom-btn" onClick={goDown}>
                  <ReadMoreIcon />
                </button>
              </div>
              <div className="preview-image">
                <img src={selectimagesrecipe[selectedIndex].image} alt="img" />
              </div>
            </div>
            {/*  */}
            <div className="item-right">
              <h1 className="description-title">
                White Chocolate & Passion Fruit Scones
              </h1>
              <p className="description-line-long"></p>
              <p className="description-subtitle">
                These delicious scones are both sweet and zingy. Perfect for
                afternoon tea!
              </p>

              <div className="item-buttons-wrap">
                <div className="min15">15 Min</div>
                <div className="easy-prep">Easy Prep</div>
                <div className="under-line">_ _ _ _ _ _</div>
              </div>

              <div className="texts">
                <p>315g Homepride self-raising flour</p>
                <p>170ml cold milk, plus extra to glaze</p>
                <p>Clotted cream, to serve</p>
                <p>60g cold butter, chopped</p>
                <p>80g white chocolate chips</p>
              </div>
            </div>
          </div>

          <p className="line" style={{ margin: 0, padding: 0 }}></p>
          <div className="cooking-method">
            <h1 className="cooking-method-title">Cooking Method</h1>
            <ul className="ul-list">
              <li>
                Preheat your oven to 200°C (180°C fan) and prepare a baking tray
                by greasing and lining it with baking paper.
              </li>
              <li>
                In a large bowl, sift the dry ingredients together, then use
                your fingertips to rub in the butter until the mixture forms
                fine crumbs
              </li>
              <li>
                Next, create a well in the centre of the bowl and add milk.
                Using a round-bladed knife, gently cut through the mixture until
                it forms a soft dough. You may need to add an additional 1-2
                tablespoons of milk to achieve the right consistency. Once the
                dough comes together, fold in your white chocolate chips.
              </li>
              <li>
                Turn the dough out onto a lightly floured surface and knead it
                briefly until smooth. Shape the dough into a 4cm-thick circle.
              </li>
              <li>
                Using a 5.5cm cutter that’s been lightly dusted with flour, cut
                out rounds from the dough. Place the scones side by side on the
                prepared baking tray. Brush the tops with extra milk to give
                them a glaze.
              </li>
              <li>
                Bake for 12-15 minutes, or until the scones are golden brown and
                have risen nicely. Serve warm with our Passion Fruit & Mango
                Curd and clotted cream. Enjoy!
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default RecipesItem;
