document.addEventListener('DOMContentLoaded', function() {
    const postForm = document.getElementById('postForm');
    const feed = document.getElementById('feed');
}); 

/* Crear nueva función */
function createPost (title,description,imageURL) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 mb-4';
    col.innerHTML =
            `
            <div class="card h-100">
                <img src="${imageURL}" class="card-img-top" alt="${title}">
                <div class="card-body">
                    <h5 class="card-title">${title}</h5>
                    <p class="card-text">${description}</p>
                </div>
                <div class="card-footer bg-white">
                    <button class="btn btn-outline-danger like-btn">
                        <i class="far fa-heart"></i>
                        <span class="like-count">0</span>
                    </button>
                </div>
            </div>
        `
        feed.prepend(col);

        const likeButton = col.querySelector('.like-btn')
        likeButton.addEventListener('click', function(){
            const icon = this.querySelector('i');
            const likeCount = this.querySelector('.like-count')

            icon.classList.toggle('fas');
            icon.classList.toggle('far');
            this.classList.toggle('liked');

            let count = parseInt(likeCount.textContent);
            if (this.classList.contains('liked')){
                likeCount.textContent = count + 1;
            }
        });
}
postForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const imageFile = document.getElementById('image').files[0];

    const imageURL = URL.createObjectURL(imageFile);
    createPost(title,description,imageURL)

    postForm.reset();
})
