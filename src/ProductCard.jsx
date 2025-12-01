import { useState } from "react";

import { RiShoppingCartLine, RiShoppingCartFill } 
  from "react-icons/ri";
import { FaArrowLeftLong } from "react-icons/fa6";
import { BsBookmark, BsBookmarkFill } 
  from "react-icons/bs";

import img1 from "./assets/images/img1.jpg";
import img2 from "./assets/images/img2.jpg";
import img3 from "./assets/images/img3.jpg";
import img4 from "./assets/images/img4.jpg";

const productCardData = [
  { id: 1, img: img1, title: "پالتوی کلاسیک شتری مردانه", description: "یک انتخاب شیک و ماندگار برای روزهای سرد زمستان.", price: 5900000, oldPrice: 7200000 },
  { id: 2, img: img2, title: "پالتو بلند مشکی زنانه کلاسیک", description: "پالتویی شیک و خوش‌دوخت با طراحی ساده و رسمی.", price: 3200000 },
  { id: 3, img: img3, title: "جلیقه پفی طوسی مردانه", description: "یک جلیقه سبک و گرم، مناسب برای استایل روزمره و سفرهای زمستانی.", price: 1800000 },
  { id: 4, img: img4, title: "کاپشن پفی بژ زنانه زمستانی", description: "یک کاپشن گرم و راحت با طراحی پفی و مدرن، مناسب برای روزهای سرد زمستان.", price: 2240000, oldPrice: 2800000 },
];

const toFarsiNumber = (num) =>
  new Intl.NumberFormat("fa-IR")
    .format(num);

const overlayStyle = {
  background: `linear-gradient(
    to top,
    rgba(0,0,0,0.7) 10%,
    transparent 80%
  )`,
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  maskImage: `linear-gradient(
    to top,
    rgba(0,0,0,1) 75%,
    transparent 100%
  )`,
  WebkitMaskImage: `linear-gradient(
    to top,
    rgba(0,0,0,1) 75%,
    transparent 100%
  )`,
};

function ProductCard() {
  const [cart, setCart] = useState({});
  const [bookmark, setBookmark] = useState({});

  const toggle = (setter, id) => 
    setter(prev => ({ ...prev, [id]: !prev[id] }));

  const handleIconClick = (e) => {
    e.preventDefault();
    e.stopPropagation(); 
  };

  const handleBookmarkClick = (id) => 
    toggle(setBookmark, id);

  const handleCartClick = (id) => 
    toggle(setCart, id);

  return (
    <section className="size-full w-fit justify-items-center justify-center content-center grid grid-cols-1 gap-4 font-primary md:grid-cols-2">
      {productCardData.map(card => (
        <a href="#" key={card.id} className="w-full">
          <article className="w-[18rem] h-[24rem] bg-white rounded-[3rem] overflow-hidden relative group md:w-[20rem] md:h-[26rem]">
            <img src={card.img} alt={card.title} className="w-full h-full object-cover select-none" />

            {/* Top-right icons */}
            <div 
              className="absolute top-5 right-3 px-2 py-4 backdrop-blur-md bg-black/35 text-secondaryColor flex flex-col gap-2 rounded-full shadow"
              onClick={handleIconClick}
            >
              <div 
                className="p-1 rounded-full cursor-pointer text-white text-2xl flex items-center justify-center"
                onClick={() => handleBookmarkClick(card.id)}
              >
                {
                  bookmark[card.id] 
                    ? <BsBookmarkFill /> 
                    : <BsBookmark />
                }
              </div>
              <div 
                className="p-1 rounded-full cursor-pointer text-white text-2xl flex items-center justify-center"
                onClick={() => handleCartClick(card.id)}
              >
                {
                  cart[card.id] 
                    ? <RiShoppingCartFill /> 
                    : <RiShoppingCartLine />
                }
              </div>
            </div>

            {/* Product detail overlay */}
            <div
              className="absolute bottom-0 left-0 right-0 h-1/2 p-5 px-3.5 flex flex-col justify-end items-end gap-6
                         opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
                         transition-all duration-500"
              style={overlayStyle}
            >
              <div className="flex flex-col items-end justify-center gap-2">
                <h3 className="text-lg font-semibold line-clamp-1 text-white dir-r">{card.title}</h3>
                <p className="text-sm text-gray-300 line-clamp-2 dir-r">{card.description}</p>
              </div>

              <div className="w-full flex flex-row-reverse items-center justify-between gap-2">
                <button className="flex flex-row-reverse text-sm items-center gap-1.5 bg-secondaryColor p-2 rounded-3xl font-semibold relative overflow-hidden group/button cursor-pointer md:text-base">
                  مشاهده محصول
                  <FaArrowLeftLong className="text-xl translate-y-0.5 transition-transform duration-300 group-hover/button:-translate-x-1" />
                </button>

                <div className="flex flex-col items-end">
                  {card.oldPrice && (
                    <div className="flex flex-row-reverse items-center gap-1 text-secondaryColor/70 font-bold line-through text-sm">
                      <p>{toFarsiNumber(card.oldPrice)}</p>
                      <p>تومان</p>
                    </div>
                  )}
                  <div className="flex flex-row-reverse items-center gap-1 text-secondaryColor font-bold text-[17px] md:text-[19px]">
                    <p>{toFarsiNumber(card.price)}</p>
                    <p>تومان</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </a>
      ))}
    </section>
  );
}

export default ProductCard;
