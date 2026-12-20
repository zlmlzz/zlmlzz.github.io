(function(window, $) {
  var Blog = window.Blog;

  function getSafeHeadingId($heading, index) {
    if ($heading.attr('id')) {
      return $heading.attr('id');
    }

    var base = Blog.normalizeText($heading.text()).trim().toLowerCase()
      .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!base) {
      base = 'heading';
    }

    var id = base;
    var next = index + 1;
    while (document.getElementById(id)) {
      id = base + '-' + next;
      next++;
    }
    $heading.attr('id', id);
    return id;
  }

  function openExternalLinks() {
    $('#main').find('a').filter(function() {
      return this.hostname !== window.location.hostname;
    }).attr({
      target: '_blank',
      rel: 'noopener noreferrer'
    });
  }

  function buildPostToc() {
    var $toc = $('#post-toc-ul');
    var $postTitle = $('#post-title, .post-title').first();

    $toc.empty();
    if (!$postTitle.length) {
      return;
    }

    if (!$postTitle.attr('id')) {
      $postTitle.attr('id', 'post-title');
    }

    $toc.append(
      $('<li>', {'class': 'post-toc-li post-toc-h1'}).append(
        $('<a>', {href: '#post-title', 'class': 'js-anchor-link'}).text($postTitle.text())
      )
    );

    $('.post').children('h2,h3').each(function(index) {
      var $heading = $(this);
      var headingText = $heading.text();
      var headingId = getSafeHeadingId($heading, index);
      var tocClass = $heading.prop('tagName') === 'H2' ? 'post-toc-h2' : 'post-toc-h3';

      $toc.append(
        $('<li>', {'class': 'post-toc-li ' + tocClass}).append(
          $('<a>', {title: headingText, href: '#' + headingId, 'class': 'js-anchor-link'}).text(headingText)
        )
      );
    });
  }

  function bindAnchorScroll() {
    $(document)
      .off('click.blogDirectoryAnchor', '.js-anchor-link')
      .on('click.blogDirectoryAnchor', '.js-anchor-link', function() {
        var $main = $('#main');
        var target = $(this.hash);
        if (!target.length) {
          return;
        }
        $main.animate({scrollTop: target.offset().top + $main.scrollTop() - 70}, 500);
      });
  }

  function bindShareCopy() {
    $('#main')
      .off('click.blogShare', '.share.copy')
      .on('click.blogShare', '.share.copy', function() {
        var input = document.createElement('input');
        input.setAttribute('id', 'inputCopy');
        input.value = window.location.href;
        document.body.appendChild(input);
        document.getElementById('inputCopy').select();
        document.execCommand('Copy');
        document.body.removeChild(input);
        $('.share.result').css('color', 'red');
      });
  }

  function showRecent() {
    var $toc = $('.toc-link');
    $toc.hide();
    $toc.slice(0, Blog.config.recentNum).fadeIn(350);
  }

  function bindSidebarFilter() {
    $('#sidebar-tags')
      .off('click.blogDirectoryFilter', '.sidebar-tag')
      .on('click.blogDirectoryFilter', '.sidebar-tag', function() {
        var filter = $(this).data('filter');
        var $toc = $('.toc-link');

        $toc.hide();
        if (filter === 'recent') {
          $toc.slice(0, Blog.config.recentNum).fadeIn(350);
        } else {
          $('.toc-link[data-tags~=' + filter + ']').fadeIn(350);
        }
        $(this).addClass('active').siblings().removeClass('active');
      });
  }

  function bindSearch() {
    $('#search-input')
      .off('input.blogDirectorySearch')
      .on('input.blogDirectorySearch', function() {
        var keyword = Blog.normalizeText($(this).val()).toLowerCase();
        var $toc = $('.toc-link');

        $toc.hide();
        $toc.filter(function() {
          return $(this).text().toLowerCase().indexOf(keyword) !== -1;
        }).fadeIn(350);
      });
  }

  function bindMenu() {
    $('#menu')
      .off('click.blogDirectoryMenu')
      .on('click.blogDirectoryMenu', function() {
        $(this).add('#sidebar').add('#menu').add('#main').toggleClass('open');
      });

    $('#post-toc-menu')
      .off('click.blogDirectoryPostToc')
      .on('click.blogDirectoryPostToc', function() {
        $('#post-toc').toggleClass('open');
      });
  }

  Blog.directory = {
    init: function() {
      bindSidebarFilter();
      bindSearch();
      bindMenu();
      showRecent();
    },
    refreshPage: function() {
      openExternalLinks();
      buildPostToc();
      bindAnchorScroll();
      bindShareCopy();
    }
  };
})(window, jQuery);
