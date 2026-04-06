// scroll end
// // faq start
// const tabBtn = document.querySelectorAll(".tabBtn");
// const tabEvent = document.querySelectorAll(".tabEvent");
// tabBtn.forEach((e) => {
//   onTabClick(tabBtn, tabEvent, e);
// });
// function onTabClick(tabBtns, tabItems, item) {
//   item.addEventListener("click", function (e) {
//     let currentBtn = item;
//     let tabId = currentBtn.getAttribute("data-tab");
//     let currentTab = document.querySelector(tabId);
//     if (currentBtn.classList.contains("active")) {
//       console.log("now active");
//       const faq = currentBtn.parentElement.querySelector(".tabEvent");
//       if (faq) {
//         faq.classList.remove("active");
//         currentBtn.classList.remove("active");
//       }
//     } else if (!currentBtn.classList.contains("active")) {
//       tabBtns.forEach(function (item) {
//         item.classList.remove("active");
//       });

//       tabItems.forEach(function (item) {
//         item.classList.remove("active");
//       });
//       currentBtn.classList.add("active");
//       currentTab.classList.add("active");
//     }
//   });
// }
// // faq end
// // sliders
// $(function () {
//   $(".hero__slider").slick({
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//     dots: false,
//     speed: 1200,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     fade: true,
//   });
// });

//  $(function () {
//   $(".testimonials__inner-slider").slick({
//     dots: true,
//     infinite: true,
//     centerMode: false,
//     fade: true,
//     arrows:true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   });
// });

// connected sliders
$(function () {
  $(".intro__slider").slick({
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
    fade: true,
    speed: 600,
  });
});

// $(function () {
//   $(".about__inner-slider").slick({
//     dots: false,
//     infinite: true,
//     centerMode: false,
//     arrows: false,
//     fade: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     asNavFor: '.about__inner-swiper',
//   });
// });

// custom arrows
var $status = $(".pagingInfo");
$(".infoClubs__slider").each(function (index, element) {
  let $slickElement = $(element);
  $slickElement.slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    arrows: true,
    prevArrow: $slickElement.next().find(".prev"),
    nextArrow: $slickElement.next().find(".next"),
    dots: false,
    fade: false,
    responsive: [
      {
        breakpoint: 930,
        settings: {},
      },
    ],
  });
});

// /*mobile slider */
// function mobileOnlySlider() {
//   $(".slider").slick({
//     infinite: true,
//     speed: 300,
//     slidesToShow: 1,
//     adaptiveHeight: false,
//     arrows: false,
//     dots: false,
//   });
// }
// if (window.innerWidth < 440) {
//   mobileOnlySlider();
// }
// function resizeListener(e) {
//   if (window.innerWidth < 440) {
//     $(".slider").addClass("sliderMob");
//     if (!$(".slider").hasClass("slick-initialized")) {
//       mobileOnlySlider();
//     }
//   } else {
//     $(".slider").removeClass("sliderMob");
//     if ($(".slider").hasClass("slick-initialized")) {
//       $(".slider").slick("unslick");
//     }
//   }
// }
// resizeListener();
// $(window).resize(resizeListener);
