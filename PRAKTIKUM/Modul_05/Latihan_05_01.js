$(document).ready(function() {

    // 1. Dasar Selektor
    $('#header').css('text-align', 'center');

    $('li').css('margin', '5px');

    // 2. Selektor Atribut
    $('img[alt="Alumni Photo 1"]').css('border', '2px solid red');

    // 3. Selektor Hirarki
    $('#alumniList li').css('font-size', '18px');

    // 4. Selektor Filter
    $('li:even').css('color', 'blue');

    $('.featured').addClass('highlight');

    // Event Handling untuk Galeri Foto
    $('.gallery img').on('click', function() {
        var src = $(this).attr('src');

        $('#modalImage').attr('src', src);
        $('#myModal').fadeIn();
    });

    $('.modal .close').on('click', function() {
        $('#myModal').fadeOut();
    });

    $(window).on('click', function(event) {
        if ($(event.target).is('#myModal')) {
            $('#myModal').fadeOut();
        }
    });

});
