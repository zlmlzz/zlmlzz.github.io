(function(window, $) {
  var Blog = window.Blog || {};

  Blog.config = $.extend({
    recentNum: 20
  }, Blog.config || {});

  Blog.configure = function(options) {
    Blog.config = $.extend(Blog.config, options || {});
  };

  Blog.normalizeText = function(value) {
    if (value === undefined || value === null) {
      return '';
    }
    return String(value);
  };

  Blog.contains = function(str, subStr) {
    if (str === undefined || str === null) {
      return false;
    }
    return str.indexOf(subStr) !== -1;
  };

  window.Blog = Blog;
})(window, jQuery);
