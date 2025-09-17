// we are select the some part with th help od id in querySelector
let  qrText = document.querySelector("#qr-text");
let sizes = document.querySelector("#sizes");
let generateBtn = document.querySelector("#generateBtn");
let downloadBtn = document.querySelector("#downloadBtn");

// QR body 
let qrContainer = document.querySelector(".qr-body");

let size = sizes.value;

//  addEventListener to the generate btn 
generateBtn.addEventListener('click', (event) => {
   event.preventDefault();   // page not refresh
   isEmptyInput();
});

//  sizes addEventListener(change)
sizes.addEventListener("change", (event) => {
 size = event.target.value;
 isEmptyInput();
});

//  addEventListener to the download qr code
// downloadBtn.addEventListener("click", () => {
//     let img = document.querySelector(".qr-body img");
//     if(img !== null){
//         let imgAtt = img.getAttribute('src');
//         downloadBtn.setAttribute("href",imgAtt);
//     } else {
//         // downloadBtn.setAttribute("href", `${document.querySelector("canvas").toDataURL()}`);
//         alert('QR doesnot exist');
//     }
// })


// update code for mobile download (code for download)
downloadBtn.addEventListener("click", () => {
    let img = document.querySelector(".qr-body img");
    let canvas = document.querySelector("canvas");

    if (img) {
        let imgAtt = img.getAttribute("src");

        // Desktop browsers
        downloadBtn.setAttribute("href", imgAtt);
        downloadBtn.setAttribute("download", "qrcode.png");

        // Mobile browsers (force download using blob)
        if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
            if (canvas) {
                canvas.toBlob(function(blob) {
                    let link = document.createElement("a");
                    link.href = URL.createObjectURL(blob);
                    link.download = "qrcode.png";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                });
            } else {
                // Agar canvas nahi hai to image new tab me open kar do
                window.open(imgAtt, "_blank");
            }
        }
    } else {
        alert("QR code does not exist");
    }
});



//   function for the  conditon of qr generator calling both generate and sizes
 function isEmptyInput(){
    if(qrText.value.length > 0){
 generateQRCode();
} else {
    alert("Enter the text or URL to generate your QR Code ")
}} 

// create function of generate qr code with the help of  js lib
function generateQRCode(){
    qrContainer.innerHTML = ""; //empty then generate new qr 
    new QRCode(qrContainer, {
        text:qrText.value,
        height:size,
        width:size,
        colorLight:"#fff",
        colorDark:"#000",
    });}
