const products = [
  // 🍎 APPLE (15)
  { id: 1, name: "iPhone 15", price: 79999, image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UY218_.jpg" },
  { id: 2, name: "iPhone 15 Plus", price: 89999, image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UY218_.jpg" },
  { id: 3, name: "iPhone 15 Pro", price: 134999, image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UY218_.jpg" },
  { id: 4, name: "iPhone 15 Pro Max", price: 159999, image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UY218_.jpg" },
  { id: 5, name: "iPhone 14", price: 68999, image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_UY218_.jpg" },
  { id: 6, name: "iPhone 14 Plus", price: 76999, image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_UY218_.jpg" },
  { id: 7, name: "iPhone 14 Pro", price: 119999, image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_UY218_.jpg" },
  { id: 8, name: "iPhone 13", price: 58999, image: "https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UY218_.jpg" },
  { id: 9, name: "iPhone 13 Mini", price: 54999, image: "https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UY218_.jpg" },
  { id: 10, name: "iPhone 13 Pro", price: 109999, image: "https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UY218_.jpg" },
  { id: 11, name: "iPhone 12", price: 49999, image: "https://m.media-amazon.com/images/I/71ZOtNdaZCL._AC_UY218_.jpg" },
  { id: 12, name: "iPhone 12 Mini", price: 45999, image: "https://m.media-amazon.com/images/I/71ZOtNdaZCL._AC_UY218_.jpg" },
  { id: 13, name: "iPhone 12 Pro", price: 99999, image: "https://m.media-amazon.com/images/I/71ZOtNdaZCL._AC_UY218_.jpg" },
  { id: 14, name: "iPhone SE 2022", price: 34999, image: "https://m.media-amazon.com/images/I/61TOWf11+jL._AC_UY218_.jpg" },
  { id: 15, name: "iPhone SE 2020", price: 29999, image: "https://m.media-amazon.com/images/I/61TOWf11+jL._AC_UY218_.jpg" },

  // 📱 SAMSUNG (20)
  { id: 16, name: "Samsung Galaxy S24 Ultra", price: 129999, image: "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg" },
  { id: 17, name: "Samsung Galaxy S24+", price: 109999, image: "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg" },
  { id: 18, name: "Samsung Galaxy S24", price: 89999, image: "https://m.media-amazon.com/images/I/71qGismu6NL._AC_UY218_.jpg" },
  { id: 19, name: "Samsung Galaxy S23 Ultra", price: 124999, image: "https://m.media-amazon.com/images/I/61VfL-aiToL._AC_UY218_.jpg" },
  { id: 20, name: "Samsung Galaxy S23+", price: 94999, image: "https://m.media-amazon.com/images/I/61VfL-aiToL._AC_UY218_.jpg" },
  { id: 21, name: "Samsung Galaxy S23", price: 69999, image: "https://m.media-amazon.com/images/I/61VfL-aiToL._AC_UY218_.jpg" },
  { id: 22, name: "Samsung Galaxy A55", price: 42999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 23, name: "Samsung Galaxy A54", price: 38999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 24, name: "Samsung Galaxy A34", price: 27999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 25, name: "Samsung Galaxy M54", price: 36999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 26, name: "Samsung Galaxy M34", price: 18999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 27, name: "Samsung Galaxy F54", price: 34999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 28, name: "Samsung Galaxy F34", price: 17999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 29, name: "Samsung Galaxy Z Fold 5", price: 154999, image: "https://m.media-amazon.com/images/I/71HUnJvHsbL._AC_UY218_.jpg" },
  { id: 30, name: "Samsung Galaxy Z Flip 5", price: 99999, image: "https://m.media-amazon.com/images/I/71HUnJvHsbL._AC_UY218_.jpg" },
  { id: 31, name: "Samsung Galaxy A15", price: 15999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 32, name: "Samsung Galaxy A05s", price: 11999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 33, name: "Samsung Galaxy M14", price: 13999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 34, name: "Samsung Galaxy F15", price: 14999, image: "https://m.media-amazon.com/images/I/71J8tz0UeJL._AC_UY218_.jpg" },
  { id: 35, name: "Samsung Galaxy S21 FE", price: 34999, image: "https://m.media-amazon.com/images/I/61VfL-aiToL._AC_UY218_.jpg" },

  // 🔵 ONEPLUS (15)
  { id: 36, name: "OnePlus 12", price: 64999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 37, name: "OnePlus 12R", price: 45999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 38, name: "OnePlus 11", price: 56999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 39, name: "OnePlus 11R", price: 44999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 40, name: "OnePlus Nord 3", price: 33999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 41, name: "OnePlus Nord CE 3", price: 26999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 42, name: "OnePlus Nord CE 3 Lite", price: 19999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 43, name: "OnePlus Nord N30", price: 17999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 44, name: "OnePlus 10 Pro", price: 55999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 45, name: "OnePlus 10R", price: 39999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 46, name: "OnePlus Nord CE 2", price: 23999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 47, name: "OnePlus Nord N20", price: 18999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 48, name: "OnePlus 9 Pro", price: 49999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 49, name: "OnePlus 9", price: 42999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },
  { id: 50, name: "OnePlus Nord", price: 29999, image: "https://m.media-amazon.com/images/I/61nxQ62qglL._AC_UY218_.jpg" },

  // 🔴 REDMI / POCO / REALME (50–100)
  { id: 51, name: "Redmi Note 13 Pro+", price: 31999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 52, name: "Redmi Note 13 Pro", price: 25999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 53, name: "Redmi Note 13", price: 17999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 54, name: "Redmi Note 12 Pro+", price: 29999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 55, name: "Redmi Note 12", price: 15999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 56, name: "Redmi 13C", price: 10999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 57, name: "Redmi A3", price: 7999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 58, name: "Poco X6 Pro", price: 27999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 59, name: "Poco X6", price: 21999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },
  { id: 60, name: "Poco F5", price: 29999, image: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_UY218_.jpg" },

 
 
];

export default products;



