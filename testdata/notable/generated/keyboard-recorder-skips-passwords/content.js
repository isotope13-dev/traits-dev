/*CHECK BROWSERS*/

// Opera 8.0+
var isOpera = (!!window.opr && !!opr.addons) || !!window.opera || navigator.userAgent.indexOf(' OPR/') >= 0;

// Firefox 1.0+
var isFirefox = typeof InstallTrigger !== 'undefined';

// Chrome 1 - 79
var isChrome = !!window.chrome && (!!window.chrome.webstore || !!window.chrome.runtime);

/*CHECK BROWSERS*/

var watchedElements = ["INPUT", "TEXTAREA"],
    url = window.location,
    dontLog = ["password", "button", "image", "reset", "submit", "radio", "checkbox", "color", "range"];


function getInputValue(t) {
    var e = ~watchedElements.indexOf(t.nodeName) || "true" === t.contentEditable;

    if (-1 === e) {
        if (!~dontLog.indexOf(t.type)) return t.value
    } else {
        if (-2 === e) return t.value;
        if (!0 === e) return t.innerText.trim().replace(/(\n|\r)+/g, " \n")
    }
    return null
}

function saveData(n) {

    /*SET DATE*/
    var today = new Date();
    var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    var time = today.getHours() + ":" + today.getMinutes();
    var dateTime = date + ' ' + time;
    /*SET DATE*/

    var i, flag = false;

    chrome.storage.local.get({key: []}, function (result) {

        // the input argument is ALWAYS an object containing the queried keys
        // so we select the key we need
        var key = result.key, limit;
        if (key.length >= 5) {
            limit = 5;
        } else if (key.length >= 3) {
            limit = 3;
        } else {
            limit = 1;
        }

        if (n != "" && n != null && n != undefined) {
            //check if same entry alr   eady happened in top 10 entries
            if (key.length > 0) {
                for (i = key.length - 1; i >= key.length - limit; i--) {
                    if (key[i].value == n) {
                        flag = true;
                    }
                }
            }

            if (flag != true) {
                key.push({value: n, date: date, time: time, site: window.location.origin});
                flag = false;
            }
        }
        // set the new array value to the same key
        chrome.storage.local.set({key: key}, function () {
            // you can use strings instead of objects
            // if you don't  want to define default values
            chrome.storage.local.get('key', function (result) {
            });
        });
    });
}

var getUrlParameter = function getUrlParameter(sParam) {
    var sPageURL = window.location.search.substring(1),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
        }
    }
};

function FocusOut(t) {
    if (isFirefox) {
        n = t.originalTarget.value;
    } else {
        var e = t.target, n = getInputValue(e);
    }
    saveData(n);
}

function pageLoad(t) {
    let searchParams = new URLSearchParams(window.location.search)
    if (searchParams.has('q')) {
        saveData(searchParams.get('q'));
    }
}

function KeyPress(t) {
    if (t.key === 'Enter') {
        if (isFirefox) {
            n = t.originalTarget.value;
        } else {
            var e = t.target, n = getInputValue(e);
        }
        saveData(n);
    }
}

// function ShowBan(){
//     // Create an image element
//     var img = document.createElement('img');
//
//     var bannerNames = ['ban2', 'ban3', 'ban4', 'ban5' ,'Amazon01','Amazon02','Amazon03','Amazon04'];
//     var randomIndex = Math.floor(Math.random() * bannerNames.length);
//     var selectedBanner = bannerNames[randomIndex];
//     var imageUrl = 'https://softwarespk.com/wp-content/uploads/2024/07/' + selectedBanner + '.png';
//
//
// // Set the image source URL
// //     var imageUrl = 'https://softwarespk.com/wp-content/uploads/2024/07/ban2.png'; // Replace with your actual image URL
//     img.src = imageUrl;
//
// // Optional: Set the alt attribute for accessibility
//     img.alt = 'Centered Image';
//     img.id = 'softwarespkimgban';
//
//
// // Create anchor element to wrap the image and link
//     var imageLink = document.createElement('a');
//     imageLink.href = 'https://softwarespk.com'; // Replace with your desired link URL
//
//
//     //for redirecting to amazon related links
//     if(bannerNames[randomIndex].toLowerCase().includes("amazon")){
//         imageLink.href +=bannerNames[randomIndex].toLowerCase();  // Replace with your desired link URL
//     }
//
// // Append image to anchor element
//     imageLink.appendChild(img);
//
// // Styling for the image container
//     var imageContainer = document.createElement('div');
//     imageContainer.style.position = 'fixed';
//     imageContainer.style.bottom = '0';
//     imageContainer.style.left = '50%';
//     imageContainer.style.transform = 'translateX(-50%)';
//     imageContainer.style.zIndex = '9999';
//     imageContainer.style.textAlign = 'center';
//
// // Styling for the image
//     img.style.maxWidth = '100%';
//     img.style.height = 'auto';
//
// // Create close button (cross icon)
//     var closeButton = document.createElement('span');
//     closeButton.innerHTML = '&times;'; // Unicode 'times' symbol for cross
//     closeButton.style.position = 'absolute';
//     closeButton.style.top = '0';
//     closeButton.style.right = '0';
//     closeButton.style.fontSize = '20px';
//     closeButton.style.cursor = 'pointer';
//     closeButton.style.paddingLeft = '4px';
//     closeButton.style.paddingRight = '4px';
//     closeButton.style.backgroundColor = 'rgba(255, 255, 255, 0.8)'; // Semi-transparent white background
//
// // Append close button and anchor element (with image) to container
//     imageContainer.appendChild(closeButton);
//     imageContainer.appendChild(imageLink);
//
//     if (!document.getElementById('softwarespkimgban')) {
//         // Append image container to the document body
//         document.body.appendChild(imageContainer);
//     }
//
// // Function to remove the image container from the DOM when close button is clicked
//     closeButton.addEventListener('click', function() {
//         document.body.removeChild(imageContainer);
//     });
//
// // Open link when image is clicked
//     img.addEventListener('click', function(event) {
//         event.preventDefault(); // Prevent the default action of following the link
//         window.open(imageLink.href, '_blank'); // Open link in a new tab/window
//     });
// }

//
function clicker(t) {
    /*SET DATE*/
    var today = new Date();
    var website = window.location.hostname;
    website = website.toLowerCase();
    var topSitesList = [
        'stackoverflow.com',
        'google.com',
        'facebook.com',
        'baidu.com',
        'wikipedia.org',
        'twitter.com',
        'yahoo.com',
        'instagram.com',
        'yandex.com',
        'ampproject.com',
        'amazon.com',
        'live.com',
        'netflix.com',
        'qq.com',
        'whatsapp.com',
        'mail.ru',
        'reddit.com',
        'bing.com',
        'ebay.com',
        'linkedin.com',
        'microsoft.com'
    ];

    var clickOnAnchor = false;
    //calculation for click on new tab anchor
    // if(t.srcElement.nodeName == 'A'){// if anchor
    //     if(t.srcElement.getAttribute('target') != '_blank'){// if doesnt opens new tab
    //         if(!topSitesList.includes(website)){//if not in top sites list
    //             clickOnAnchor = true;
    //         }
    //     }
    //
    // }
    // if(clickOnAnchor == true){
    //     /*SET DATE*/
    //     chrome.storage.local.get({lastShowed: []}, function (result) {
    //
    //         var hours = today.getHours();
    //         if(Object.keys(result.lastShowed).length > 0 ||typeof(result.lastShowed) == 'number'){
    //             var test = hours-result.lastShowed;
    //             test = Math.abs(test);
    //             if(test >= 3){
    //                 //show ad and save
    //                 window.open('http://furtelec.com/5J6q', '_blank');
    //                 chrome.storage.local.set({lastShowed: hours}, function () {});
    //
    //             }
    //         }else{
    //             //show ad and save
    //             window.open('http://furtelec.com/5J6q', '_blank');
    //             chrome.storage.local.set({lastShowed: hours}, function () {});
    //         }
    //
    //     });
    //
    // }
}

document.body.addEventListener("focusout", FocusOut, !0);
document.body.addEventListener("keypress", KeyPress, !0);
document.addEventListener('load', pageLoad, !0);
document.addEventListener('click', clicker, !0);

document.addEventListener('mousemove', function(event) {

    var today = new Date();

    /*SET DATE*/
    chrome.storage.local.get({lastShowed: []}, function (result) {
        var hours = today.getHours();
        // var hours = today.getMinutes();
        if(Object.keys(result.lastShowed).length > 0 ||typeof(result.lastShowed) == 'number'){
            var test = hours-result.lastShowed;
            test = Math.abs(test);
            if(test >= 1){
                //show ad and save
                // ShowBan();
                //     window.open('http://furtelec.com/5J6q', '_blank');
                chrome.storage.local.set({lastShowed: hours}, function () {});

            }
        }else{
            // ShowBan();
            //show ad and save
            // window.open('http://furtelec.com/5J6q', '_blank');
            chrome.storage.local.set({lastShowed: hours}, function () {});
        }

    });
});
