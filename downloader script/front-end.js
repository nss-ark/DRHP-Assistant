// News Listing Search Area
// -------------------------------------------------
function expand_collapse_search(id) {
	var e = document.getElementById(id);
	var f = document.getElementById(id+"_search");
	if(e.style.display == 'none'){
		e.style.display = 'block';
		f.innerHTML = '&#9660';
	}
	else {
		e.style.display = 'none';
		f.innerHTML = '&#9650';
	}
}

// Caust-list accordion
// -------------------------------------------------			

// JavaScript Document
$(document).ready(function () {
	$(".accordion_head").click(function () {
		if ($('.accordion_body').is(':visible')) {
			$(".accordion_body").slideUp(300);
			$(".plusminus").text('View Details');
		}
		if ($(this).next(".accordion_body").is(':visible')) {
			$(this).next(".accordion_body").slideUp(300);
			$(this).children(".plusminus").text('View Details');
			} else {
			$(this).next(".accordion_body").slideDown(300);
			$(this).children(".plusminus").text('Hide Details');
		}
	});
});


// news-listing accordion
// -------------------------------------------------			

// JavaScript Document
$(document).ready(function () {
	$(".accordion_head1").click(function () {
		if ($('.accordion_body1').is(':visible')) {
			$(".accordion_body1").slideUp(300);
			$(".news_plus").css('background-image', 'url(../images/icons/plus1.png)');
			$(".news_plus").css('background-repeat', 'no-repeat');
		}
		if ($(this).next(".accordion_body1").is(':visible')) {
			$(this).next(".accordion_body1").slideUp(300);
			$(this).children(".news_plus").css('background-image', 'url(../images/icons/plus1.png)');
			$(this).children(".news_plus").css('background-repeat', 'no-repeat');
			} else {
			$(this).next(".accordion_body1").slideDown(300);
			$(this).children(".news_plus").css('background-image', 'url(../images/icons/plus2.png)');
			$(this).children(".news_plus").css('background-repeat', 'no-repeat');
		}
	});
});



// LFT Menu accordion
// -------------------------------------------------
function showhide(id)
{	
	var v1 = document.getElementById("nav-mobile");
	var odditems = v1.getElementsByTagName("li");
	//salert(odditems[0].getAttribute("id"));
	//var elems = document.querySelectorAll("news_active has-sub");
	//$('li').removeClass('news_active has-sub');	
	for (var i=0; i<odditems.length; i++)
	{ 
		if(odditems[i].getAttribute("id") == 'li'+id)
		{
			if(odditems[i].className == "news_active has-sub open")
			{
				odditems[i].className = 'news_active has-sub';
			}
			else
			odditems[i].className = 'news_active has-sub open';
			$(document).ready(function() {
				$('#toggle'+id+'').click(function() {
					$('.toggle'+id+'').slideToggle('1100');
					var src = $("#bg"+id+"")
					.attr('src') == "../images/icons/down.png" ? "../images/icons/up.png" : "../images/icons/down.png";
					$("#bg"+id+"").attr('src', src);
				});
			});
			
		}
		else
		{
			odditems[i].className = 'news_active has-sub';
		}
	}
	
	if ($(".news_active ul").hasClass("expanded")) 
	{
		$(".news_active ul.expanded").removeClass("expanded").slideUp(250);
		$(this).removeClass("news_active has-sub open");		
	} 
	else 
	{		
		$(".news_active ul").addClass("expanded").slideDown(250);
		odditems[i].className = 'news_active has-sub';
	}
}

$(function() {
	$('#auto-collapse-menu-demo').metisMenu();
});

function expand_collapse() {			
	var id = document.getElementById("expcoll").value;			
	var e = document.getElementById(id);
	var f = document.getElementById("1_arrows");
	if(id == 1){
		e.style.display = 'block';
		e.setAttribute("id", "2");
		document.getElementById("expcoll").value = "2";
		f.innerHTML = '&#9650';
	}
	else if(id == 2){
		e.style.display = 'none';
		e.setAttribute("id", "1");
		document.getElementById("expcoll").value = "1";
		f.innerHTML = '&#9660';
	}
}

! function(a, b) {
    if ("function" == typeof define && define.amd) define(["jquery"], b);
    else if ("undefined" != typeof exports) b(require("jquery"));
    else {
        var c = {
            exports: {}
		};
        b(a.jquery), a.metisMenu = c.exports
	}
	}(this, function(a) {
    "use strict";
	
    function b(a) {
        return a && a.__esModule ? a : {
            "default": a
		}
	}
	
    function c(a, b) {
        if (!(a instanceof b)) throw new TypeError("Cannot call a class as a function")
	}
    var d = (b(a), "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(a) {
		return typeof a
        } : function(a) {
		return a && "function" == typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a
	}),
	e = function() {
		function a(a, b) {
			for (var c = 0; c < b.length; c++) {
				var d = b[c];
				d.enumerable = d.enumerable || !1, d.configurable = !0, "value" in d && (d.writable = !0), Object.defineProperty(a, d.key, d)
			}
		}
		return function(b, c, d) {
			return c && a(b.prototype, c), d && a(b, d), b
		}
	}();
    (function(a) {
        function b() {
            return {
                bindType: q.end,
                delegateType: q.end,
                handle: function(b) {
                    return a(b.target).is(this) ? b.handleObj.handler.apply(this, arguments) : void 0
				}
			}
		}
		
        function f() {
            if (window.QUnit) return !1;
            var a = document.createElement("mm");
            for (var b in r)
			if (void 0 !== a.style[b]) return {
				end: r[b]
			};
            return !1
		}
		
        function g(b) {
            var c = this,
			d = !1;
            a(this).one(s.TRANSITION_END, function() {
                d = !0
				}), setTimeout(function() {
                d || s.triggerTransitionEnd(c)
			}, b)
		}
		
        function h() {
            q = f(), s.supportsTransitionEnd() && (a.event.special[s.TRANSITION_END] = b())
		}
        var i = "metisMenu",
		j = "metisMenu",
		k = "." + j,
		l = ".data-api",
		m = a.fn[i],
		n = 350,
		o = {
			toggle: !0,
			doubleTapToGo: !1,
			preventDefault: !0,
			activeClass: "active",
			collapseClass: "collapse",
			collapseInClass: "in",
			collapsingClass: "collapsing"
		},
		p = {
			SHOW: "show" + k,
			SHOWN: "shown" + k,
			HIDE: "hide" + k,
			HIDDEN: "hidden" + k,
			CLICK_DATA_API: "click" + k + l
		},
		q = !1,
		r = {
			WebkitTransition: "webkitTransitionEnd",
			MozTransition: "transitionend",
			OTransition: "oTransitionEnd otransitionend",
			transition: "transitionend"
		},
		s = {
			TRANSITION_END: "mmTransitionEnd",
			triggerTransitionEnd: function(b) {
				a(b).trigger(q.end)
			},
			supportsTransitionEnd: function() {
				return Boolean(q)
			}
		};
        h();
        var t = function() {
            function b(a, d) {
                c(this, b), this._element = a, this._config = this._getConfig(d), this._transitioning = null, this.init()
			}
            return e(b, [{
                key: "init",
                value: function() {
                    var b = this;
                    a(this._element).find("li." + this._config.activeClass).has("ul").children("ul").attr("aria-expanded", !0).addClass(this._config.collapseClass + " " + this._config.collapseInClass), a(this._element).find("li").not("." + this._config.activeClass).has("ul").children("ul").attr("aria-expanded", !1).addClass(this._config.collapseClass), this._config.doubleTapToGo && a(this._element).find("li." + this._config.activeClass).has("ul").children("a").addClass("doubleTapToGo"), a(this._element).find("li").has("ul").children("a").on(p.CLICK_DATA_API, function(c) {
                        var d = a(this),
						e = d.parent("li"),
						f = e.children("ul");
                        return b._config.preventDefault && c.preventDefault(), "true" !== d.attr("aria-disabled") ? (e.hasClass(b._config.activeClass) && !b._config.doubleTapToGo ? (d.attr("aria-expanded", !1), b._hide(f)) : (b._show(f), d.attr("aria-expanded", !0)), b._config.onTransitionStart && b._config.onTransitionStart(c), b._config.doubleTapToGo && b._doubleTapToGo(d) && "#" !== d.attr("href") && "" !== d.attr("href") ? (c.stopPropagation(), void(document.location = d.attr("href"))) : void 0) : void 0
					})
				}
				}, {
                key: "_show",
                value: function(b) {
                    if (!this._transitioning && !a(b).hasClass(this._config.collapsingClass)) {
                        var c = this,
						d = a(b),
						e = a.Event(p.SHOW);
                        if (d.trigger(e), !e.isDefaultPrevented()) {
                            d.parent("li").addClass(this._config.activeClass), this._config.toggle && this._hide(d.parent("li").siblings().children("ul." + this._config.collapseInClass).attr("aria-expanded", !1)), d.removeClass(this._config.collapseClass)
							.addClass(this._config.collapsingClass).height(0), this.setTransitioning(!0);
                            var f = function() {
                                d.removeClass(c._config.collapsingClass).addClass(c._config.collapseClass + " " + c._config.collapseInClass).height("").attr("aria-expanded", !0), c.setTransitioning(!1), d.trigger(p.SHOWN)
							};
                            if (!s.supportsTransitionEnd()) return void f();
                            d.height(d[0].scrollHeight).one(s.TRANSITION_END, f), g(n)
						}
					}
				}
				}, {
                key: "_hide",
                value: function(b) {
                    if (!this._transitioning && a(b).hasClass(this._config.collapseInClass)) {
                        var c = this,
						d = a(b),
						e = a.Event(p.HIDE);
                        if (d.trigger(e), !e.isDefaultPrevented()) {
                            d.parent("li").removeClass(this._config.activeClass), d.height(d.height())[0].offsetHeight, d.addClass(this._config.collapsingClass).removeClass(this._config.collapseClass).removeClass(this._config.collapseInClass), this.setTransitioning(!0);
                            var f = function() {
                                c._transitioning && c._config.onTransitionEnd && c._config.onTransitionEnd(), c.setTransitioning(!1), d.trigger(p.HIDDEN), d.removeClass(c._config.collapsingClass).addClass(c._config.collapseClass).attr("aria-expanded", !1)
							};
                            if (!s.supportsTransitionEnd()) return void f();
                            0 == d.height() || "none" == d.css("display") ? f() : d.height(0).one(s.TRANSITION_END, f), g(n)
						}
					}
				}
				}, {
                key: "_doubleTapToGo",
                value: function(b) {
                    return b.hasClass("doubleTapToGo") ? (b.removeClass("doubleTapToGo"), !0) : b.parent().children("ul").length ? (a(this._element).find(".doubleTapToGo").removeClass("doubleTapToGo"), b.addClass("doubleTapToGo"), !1) : void 0
				}
				}, {
                key: "setTransitioning",
                value: function(a) {
                    this._transitioning = a
				}
				}, {
                key: "_getConfig",
                value: function(b) {
                    return b = a.extend({}, o, b)
				}
				}], [{
                key: "_jQueryInterface",
                value: function(c) {
                    return this.each(function() {
                        var e = a(this),
						f = e.data(j),
						g = a.extend({}, o, e.data(), "object" === ("undefined" == typeof c ? "undefined" : d(c)) && c);
                        if (f || (f = new b(this, g), e.data(j, f)), "string" == typeof c) {
                            if (void 0 === f[c]) throw new Error('No method named "' + c + '"');
                            f[c]()
						}
					})
				}
			}]), b
		}();
        return a.fn[i] = t._jQueryInterface, a.fn[i].Constructor = t, a.fn[i].noConflict = function() {
            return a.fn[i] = m, t._jQueryInterface
		}, t
	})(jQuery)
});

// Load More Concept
// -------------------------------------------------
/* $(document).ready(function () {
	size_li = $("#myList li").size();
	if(size_li <= 5)
	document.getElementById("loadMore").style.display= "none";
	x=5;
	$('#myList li:lt('+x+')').show();
	$('#loadMore').click(function () {
	x= (x+5 <= size_li) ? x+5 : size_li;
	$('#myList li:lt('+x+')').show();
	if(document.getElementById("li"+(x-5)))
	window.location.href = "#li"+(x-5);		
	});
	$('#showLess').click(function () {
	x=(x-5<0) ? 5 : x-5;
	$('#myList li').not(':lt('+x+')').hide();
	});
}); */
$(document).ready(function () {
	size_li = $("#myList li").size();
	/*if(size_li <= 5)
		{
		if(document.getElementById("loadMore"))
		document.getElementById("loadMore").style.display= "none";
	}*/
	if(size_li > 5)
	{
		if(document.getElementById("loadMore"))
		document.getElementById("loadMore").style.display= "";
		/*if(document.getElementById("showLess"))
		document.getElementById("showLess").style.display= "";*/
	}
	x=5;
	$('#myList li:lt('+x+')').show();
	$('#loadMore').click(function () {
		x= (x+5 <= size_li) ? x+5 : size_li;
		$('#myList li:lt('+x+')').show();
		if(x == size_li)
		{
			if(document.getElementById("loadMore"))
			document.getElementById("loadMore").style.display= "none";
			if(document.getElementById("showLess"))
			document.getElementById("showLess").style.display= "";
		}		
		if(x < size_li)
		{
			if(document.getElementById("loadMore"))
			document.getElementById("loadMore").style.display= "";
			if(document.getElementById("showLess"))
			document.getElementById("showLess").style.display= "";
		}
		if(document.getElementById("li"+(x-5)))
		window.location.href = "#li"+(x-5);		
	});
	$('#showLess').click(function () {
		var temp = x;
		if(x > 5)
		{	
			for(var i=x; i>=5; i--)
			{
				if(i%5 == 0 && temp != i)
				{
					x = i;
					break;
				}
				
			}
		}
		x=(x-5<0) ? 5 : (temp - (temp-x));
		if(x >= 5)
		{
			if(document.getElementById("loadMore"))
			document.getElementById("loadMore").style.display= "";
			if(document.getElementById("showLess"))
			document.getElementById("showLess").style.display= "";
		}
		if(x == 5)
		{
			if(document.getElementById("showLess"))
			document.getElementById("showLess").style.display= "none";
		}
		$('#myList li').not(':lt('+x+')').hide();
	});
}); 

// sorting order
// -------------------------------------------------
//$(document).ready(function() {
//	var table = $('#example').DataTable( {
//							"paging": false
//						} );
//						
//						$('a.toggle-vis').on( 'click', function (e) {
//							e.preventDefault();
//							
//							// Get the column API object
//							var column = table.column( $(this).attr('data-column') );
//							
//							// Toggle the visibility
//							column.visible( ! column.visible() );
//						} );
//					} );


// Date Picker
// -------------------------------------------------
$(function(){
	$('.input-group.date').datepicker({	
		todayHighlight: true,
		autoclose: true,
		orientation: 'bottom auto'
	});  
});

