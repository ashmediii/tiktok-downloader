

function downloadVideo() {
    var url = document.getElementById('tiktokURL').value;
    if (!url) { 
        alert("الرجاء إدخال رابط الفيديو"); 
        return; 
    }
    // فتح رابط التحميل عبر ssstik.io
    window.open('https://ssstik.io/en/queue?url=' + encodeURIComponent(url), '_blank');
}