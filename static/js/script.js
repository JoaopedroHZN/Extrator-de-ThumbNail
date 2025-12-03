function getThumb(){

    const link_video = document.getElementById('link_video').value;
    let video_id;
    
    if (link_video.includes('watch?v=')) {
        video_id = link_video.split('v=')[1];

        if (video_id.includes('&')) {
            video_id = video_id.split('&')[0];
        }
    } else if (link_video.includes('youtu.be/')) {

        video_id = link_video.split('youtu.be/')[1];

        if (video_id.includes('?')) {
            video_id = video_id.split('?')[0];
        }
    }
    if (video_id) {
        const thumbnail_url = `https://i3.ytimg.com/vi/${video_id}/maxresdefault.jpg`;
        document.getElementById("img").setAttribute('src', thumbnail_url);
    } else {
        document.getElementById("img").setAttribute('src', '');
        alert("Por favor, insira um link de vídeo válido do YouTube.");
    }
}