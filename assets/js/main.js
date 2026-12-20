---
    layout: null
---

(function(window, $) {
  $(function() {
    var Blog = window.Blog;

    Blog.configure({
      recentNum: {{ site.recent_num | default: 20 }}
    });

    function refreshPage() {
      Blog.directory.refreshPage();
    }

    Blog.directory.init();
    refreshPage();

    NProgress.configure({ showSpinner: false });

    $(document).pjax('#sidebar-avatar, .toc-link', '#main', {
      fragment: '#main',
      timeout: 3000
    });

    $(document)
      .off('pjax:click.blogMain pjax:end.blogMain')
      .on('pjax:click.blogMain', function() {
        NProgress.start();
        $('#main').removeClass('fadeIn');
      })
      .on('pjax:end.blogMain', function() {
        refreshPage();
        NProgress.done();
        $('#main').scrollTop(0).addClass('fadeIn');
        if ($(window).width() <= 1024) {
          $('#menu, #sidebar, #main').removeClass('open');
        }
      });
  });
})(window, jQuery);
