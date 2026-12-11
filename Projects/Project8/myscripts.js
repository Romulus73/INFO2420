// Images for the print and logo rollovers

var PrintButton1 = new Image();
var PrintButton2 = new Image();
var logo1 = new Image();
var logo2 = new Image();

PrintButton1.src = "Images/print1.jpg";
PrintButton2.src = "Images/print2.jpg";
logo1.src = "Images/logo1.jpg";
logo2.src = "Images/logo2.jpg";

// Images and titles for the food gallery

var imgArray = [
    "image1lg.jpg",
    "image2lg.jpg",
    "image3lg.jpg",
    "image4lg.jpg"
];

var titleArray = [
    "Pasta and Fresh Ingredients",
    "Grilled Steak",
    "Raspberry Cake",
    "Dutch Oven Cooking"
];

var imgPath = "Images/fullsize/";

function swapImage(imgID) {
    var theImage = document.getElementById("theImage");
    var textDiv = document.getElementById("bottomText");

    theImage.src = imgPath + imgArray[imgID];
    theImage.alt = titleArray[imgID];
    textDiv.textContent = titleArray[imgID];
}

function preloadImages() {
    for (var i = 0; i < imgArray.length; i++) {
        var tmpImg = new Image();
        tmpImg.src = imgPath + imgArray[i];
    }
}

function swapPrint(imageFile) {
    document.getElementById("print").src = "Images/" + imageFile;
}

function swapLogo(imageFile) {
    document.getElementById("logoImage").src = "Images/" + imageFile;
}