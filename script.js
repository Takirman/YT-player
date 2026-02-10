const input = document.querySelector('.input')
const btn = document.querySelector('button')
const player = document.querySelector('.player')
const preview = document.querySelector('.preview')

btn.addEventListener('click', (e) => {
    e.preventDefault()

    const request = `https://www.googleapis.com/youtube/v3/search?part=snippet&key=AIzaSyBtpCmb4WHmKy3I10fzVprfjfW172m8ZnQ&q=${input.value}&type=video`

    fetch(request)
        .then(response => response.json())
        .then(data => {
            const videos = data.items
            const frstVideo = videos[0].id.videoId
            renderPlayer(frstVideo)
            renderPreview(videos)
        })

    function renderPlayer(video) {
        player.innerHTML = `
            <iframe width="560" height="315" 
                src="https://www.youtube.com/embed/${video}" 
                frameborder="0" 
                allow="autoplay; 
                encrypted-media" 
                allowfullscreen
            </iframe>
        `
    }

    function renderPreview(videos) {
        preview.innerHTML = ''

        videos.slice(0, 5).forEach(video => {
            const ssylka = video.snippet.thumbnails.medium.url
            const id = video.id.videoId

            const img = document.createElement('img')
            img.src = ssylka
            img.style.width = '200px'
            img.style.margin = '10px'

            img.addEventListener('click', () => { renderPlayer(id) })
            preview.appendChild(img)
        });


    }
})




