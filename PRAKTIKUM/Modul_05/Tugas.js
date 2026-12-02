
$(document).ready(function() {

    // Menampilkan gambar dengan efek fade-in
    $('.gallery img').hide().each(function(index) {
        $(this).delay(index * 300).fadeIn(800);
    });

    // Menampilkan gambar di tengah modal
    $('.gallery img').click(function() {
        var src = $(this).attr('src');

        $('#modalImage').attr('src', src);

        $('#myModal')
            .css('display', 'flex')
            .hide()
            .fadeIn(300);
    });

    // Menutup modal melalui tombol X
    $('.close').click(function() {
        $('#myModal').fadeOut(300);
    });

    // Menutup modal jika area luar gambar diklik
    $('#myModal').click(function(event) {
        if ($(event.target).is('#myModal')) {
            $('#myModal').fadeOut(300);
        }
    });

});