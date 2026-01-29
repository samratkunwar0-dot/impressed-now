// Step 1: Get DOM elements
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

// Move the first thumbnail to the end initially (optional adjustment for visual balance)
thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);

let timeRunning = 3000;
let timeAutoNext = 7000;
let runTimeOut;
let runNextAuto;

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}

function showSlider(type){
    let  SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        // Move the first slider item to the end
        SliderDom.appendChild(SliderItemsDom[0]);
        // Move the first thumbnail to the end
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        // Add class to trigger CSS animation
        carouselDom.classList.add('next');
    }else{
        // Move the last slider item to the start
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        // Move the last thumbnail to the start
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        // Add class to trigger CSS animation
        carouselDom.classList.add('prev');
    }

    // Clear the timeout so we don't have conflicting animations
    clearTimeout(runTimeOut);
    
    // Remove the animation classes after the animation duration (matches CSS time)
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    // Reset the auto-play timer
    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
}