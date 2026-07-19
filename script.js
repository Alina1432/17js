// 56742122-124f13b28372e0831c12f125d

let apiKey = '56742122-124f13b28372e0831c12f125d';
let page = 1;

let gallery = document.getElementById('gallery');
let loadMoreBtn = document.getElementById('load_more');

function loadImages() {
    fetch(`https://pixabay.com/api/?key=${apiKey}&editors_choice=true&image_type=photo&page=${page}&per_page=12`)
        .then((response) => {
            if (!response.ok) {
                console.log('Помилка');
            }
            return response.json()
        })
        .then((data) => {
            let images = data.hits;
            let newImagesHtml = '';

            images.forEach((img) => {
                let imgUrl = img.webformatURL;
                let imgWidth = img.webformatWidth;
                let imgHeight = img.webformatHeight;
                
                newImagesHtml += `
                    <div class="card">
                        <img src="${imgUrl}" width="${imgWidth}" height="${imgHeight}">
                    </div>
                `;
            });
            gallery.innerHTML += newImagesHtml;
        })
        .catch((error) => {
            console.log(error)
        })
}
loadImages();

loadMoreBtn.onclick = () => {
    page = page + 1;
    loadImages()
}