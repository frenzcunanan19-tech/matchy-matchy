$(document).ready(function() {
  $('img').click(function() {
    let currentSrc = $(this).attr('src');
    let altSrc = $(this).attr('data-alt-src');
    
    $(this).attr('src', altSrc);
    $(this).attr('data-alt-src', currentSrc);

    console.log('data-alt-src is now:', $(this).attr('data-alt-src'));
  });
});
