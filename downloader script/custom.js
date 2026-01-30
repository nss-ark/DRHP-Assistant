$(function() {
  $('head').append('<meta name="theme-color" content="#154063" />','<meta http-equiv="Content-Type" content="text/html;charset=utf-8">');
});

function getfocus(){
    document.getElementById('div').focus();
}
function losefocus(){
    document.getElementById('div').blur();
}
/*For Search */
$('div.search-list-top').on('focus', 'li', function() {
    $this = $(this);
    $this.addClass('active').siblings().removeClass();
    $this.closest('div.search-list-top').scrollTop($this.index() * $this.outerHeight());
}).on('keydown', 'li', function(e) {
    $this = $(this);
    if (e.keyCode == 40) {        
        $this.next().focus();
        return false;
    } else if (e.keyCode == 38) {        
        $this.prev().focus();
        return false;
    }
	}).find('li').first().focus();	
/*text*/

/*font size*/
$.noConflict();
jQuery( document ).ready(function( $ ) {
var $affectedElementsPage = $("body,h1,h2,h3,h4,h5,h6,p,ul,ol,li,a,input,table,thead,th,tbody,td,span,div,section"); // Can be extended, ex. $("div, p, span.someClass")
var pct = 0;
// Storing the original size in a data attribute so size can be reset
$affectedElementsPage.each( function(){
  var $this = $(this);
  $this.data("orig-size", $this.css("font-size") );
});

$("#incfont").click(function(){
	if(pct < 3)
    {
		changeFontSizePage(1);
        pct++;
    }
})

$("#decfont").click(function(){
    if(pct > -3)
    {
	    changeFontSizePage(-1);
        pct--;
    }
})

$("#resetfont").click(function(){
    pct = 0;
  $affectedElementsPage.each( function(){
        var $this = $(this);
        $this.css( "font-size" , $this.data("orig-size") );
   });
})

function changeFontSizePage(direction){
        $affectedElementsPage.each( function(){
        var $this = $(this);
        $this.css( "font-size" , parseInt($this.css("font-size"))+direction );
        });
}
});


/* =========================================================
Home page slider
============================================================ */


jQuery(function() {
	if ($(".flexslider")[0]){
	jQuery('.flexslider').flexslider({
	  animation: "slide",
	  slideshow: true,
	  controlsContainer: ".flexslider-container"
  });
 $.noConflict();
}

});



/* =========================================================
Featured news slider
============================================================ */
jQuery(function() {
    jQuery('#feature-news').carouFredSel({
        responsive: true,
        prev: '#prev1',
        next: '#next1',
        width: '100%',
        scroll: 1,
        auto: false,
        items: {
            width: 210,
            visible: {
                min: 1,
                max: 1
            }
        }
    });
    /* =========================================================
Video news slider
============================================================ */
    jQuery('#media-news').carouFredSel({
        responsive: true,
        prev: '#prev2',
        next: '#next2',
        width: '100%',
        scroll: 1,
        auto: false,
        items: {
            width: 110,
            visible: {
                min: 1,
                max: 5
            }
        }
    });
});



/* =========================================================
Create mobile menu
============================================================ */
jQuery(document).ready(function(){
    // Create the dropdown base
    jQuery("<select />").appendTo("#main-menu");
    jQuery("#main-menu select").attr("id","responsive-menu");

    // Create default option "Go to..."
    jQuery("<option />", {
        "selected": "selected",
        "value"   : "",
        "text"    : "Go to..."
    }).appendTo("#main-menu select");

    // Populate dropdown with menu items
    jQuery("#main-menu a").each(function() {
        var el = jQuery(this);
        jQuery("<option />", {
            "value"   : el.attr("href"),
            "text"    : el.text()
        }).appendTo("#main-menu select");
    });
    jQuery("#responsive-menu").change(function() {
        window.location = jQuery(this).find("option:selected").val();
    });

});
/* =========================================================
Create mobile menu
============================================================ */
jQuery(document).ready(function(){
    // Create the dropdown base
    jQuery("<select />").appendTo("#top-nav");
    jQuery("#top-nav select").attr("id","top-responsive-menu");

    // Create default option "Go to..."
    jQuery("<option />", {
        "selected": "selected",
        "value"   : "",
        "text"    : "Navigation..."
    }).appendTo("#top-nav select");

    // Populate dropdown with menu items
    jQuery("#top-nav a").each(function() {
        var el = jQuery(this);
        jQuery("<option />", {
            "value"   : el.attr("href"),
            "text"    : el.text()
        }).appendTo("#top-nav select");
    });
    jQuery("#top-responsive-menu").change(function() {
        window.location = jQuery(this).find("option:selected").val();
    });

});


/* =========================================================
Social icons hover
============================================================ */
jQuery(document).ready(function(){
    jQuery("#header-top .social-links a").mouseenter(function(){
        jQuery(this).find('img').fadeTo(300, 0);
    }).mouseleave(function(){
        jQuery(this).find('img').fadeTo(300, 1);
    });
    jQuery("#footer-aside .social-links a").mouseenter(function(){
        jQuery(this).find('img').fadeTo(300, 0);
    }).mouseleave(function(){
        jQuery(this).find('img').fadeTo(300, 1);
    });
});
/* =========================================================
Fix css
============================================================ */
jQuery(document).ready(function(){
    jQuery(".loading-gif").hide();
    if(jQuery("#comments #respond").prev().find("li").length==0){
        jQuery("#comments #respond").css("border-top","none");
    }
    jQuery('.h-post-item').parent().find('.pagination').css({
        "border-top":"solid 1px #cccccc",
        "padding-top":"5px"
    });
    jQuery(".container .kp-divider:last").remove();
    jQuery("#main-nav ul li:first-child a").css("border-top","none");
    jQuery("#main-nav ul ul li:first-child").css("margin-top",0);
    jQuery("#main-nav ul li:first-child").css("border-top","none");
    jQuery("#footer-aside .footer-widget ul li:last-child").css("border-bottom","none");
    jQuery("#sidebar .widget ul li:last-child").css("border-bottom","none");
    jQuery(".vertical-widget li:first-child").css("margin-top",0);
    jQuery("#top-nav ul li ul li:last-child").css("border-bottom","none");
    jQuery(".h-post-item li:last-child").css({
        "border-bottom":"none",
        "padding-bottom":5
    });

});
/* =========================================================
Accordion
============================================================ */
jQuery(document).ready(function() {
    (function() {
        var acc_wrapper=jQuery('.acc-wrapper');
        if (acc_wrapper.length >0)
        {
            jQuery('.acc-wrapper .accordion-container').hide();
            jQuery.each(acc_wrapper, function(index, item){
                jQuery(this).find(jQuery('.accordion-title')).first().addClass('active').next().show();

            });
            jQuery('.accordion-title').on('click', function(e) {
                if( jQuery(this).next().is(':hidden') ) {
                    jQuery(this).parent().find(jQuery('.active')).removeClass('active').next().slideUp(300);
                    jQuery(this).toggleClass('active').next().slideDown(300);
                }
                e.preventDefault();
            });
        }
    })();
});


/* =========================================================
Scroll to top
============================================================ */
jQuery(document).ready(function(){
    // scroll body to 0px on click
    jQuery('#scroll-to-top').click(function () {
        jQuery('body,html').animate({
            scrollTop: 0
        }, 800);
        return false;
    });

});

/* =========================================================
Remove Broken Images
============================================================ */
jQuery(window).bind('load', function() {
    jQuery('img').each(function() {
        if((typeof this.naturalWidth != "undefined" && this.naturalWidth == 0 ) || this.readyState == 'uninitialized' ) {
            var parent = jQuery(this).parent();
            if(  parent[0].tagName.toLowerCase() == 'a'){
                parent.remove();
            }else{
                jQuery(this).remove();
            }
        }
    });
})

/* =========================================================
Body blck & White
============================================================ */
$(document).ready(function(){
	$('.dfont a').on('click', function(){
		$(".dfont a").removeAttr("href");
                
                //for yellow
          $('ul li.active a').removeClass('yellow_bg');		
		$('body').removeClass('yellow_bg');
		$('div').removeClass('yellow_bg');
		$('section').removeClass('yellow_bg');
		$('header').removeClass('yellow_bg');
		$('footer').removeClass('yellow_bg');
		$('nav').removeClass('yellow_bg');
		$('ul li').removeClass('yellow_bg');
		$('a').removeClass('yellow_bg');
		$('button').removeClass('yellow_bg');
		$('span').removeClass('yellow_bg');
		$('input').removeClass('yellow_bg');
		$('strong').removeClass('yellow_bg');
		$('p').removeClass('yellow_bg');
		$('h1').removeClass('yellow_bg');
		$('h2').removeClass('yellow_bg');
		$('h3').removeClass('yellow_bg');
		$('h4').removeClass('yellow_bg');
		$('h5').removeClass('yellow_bg');
		$('h6').removeClass('yellow_bg');
		$('.calender-list li a').removeClass('yellow_bg');
		$('.gt_social_icons li a').removeClass('yellow_bg');
		$('.tab-content a').removeClass('yellow_bg');
		$('ul li.active a').removeClass('yellow_bg');
		$('.table tr td').removeClass('yellow_bg');
		$('.table tr th').removeClass('yellow_bg');
		$('.active').removeClass('yellow_bg');
		$('.bfont').removeClass('yellow_bg');
		
		$('.page-header').removeClass('yellow_bg');
		$('.page-header .page-header-menu').removeClass('yellow_bg');
		$('.tab-content .nav-pills ul li a').removeClass('yellow');
                
                 //for blue
                $('ul li.active a').removeClass('blue_bg');		
		$('body').removeClass('blue_bg');
		$('div').removeClass('blue_bg');
		$('section').removeClass('blue_bg');
		$('header').removeClass('blue_bg');
		$('footer').removeClass('blue_bg');
		$('nav').removeClass('blue_bg');
		$('ul li').removeClass('blue_bg');
		$('a').removeClass('blue_bg');
		$('button').removeClass('blue_bg');
		$('span').removeClass('blue_bg');
		$('input').removeClass('blue_bg');
		$('strong').removeClass('blue_bg');
		$('p').removeClass('blue_bg');
		$('h1').removeClass('blue_bg');
		$('h2').removeClass('blue_bg');
		$('h3').removeClass('blue_bg');
		$('h4').removeClass('blue_bg');
		$('h5').removeClass('blue_bg');
		$('h6').removeClass('blue_bg');
		$('.calender-list li a').removeClass('blue_bg');
		$('.gt_social_icons li a').removeClass('blue_bg');
		$('.tab-content a').removeClass('blue_bg');
		$('ul li.active a').removeClass('blue_bg');
		$('.table tr td').removeClass('blue_bg');
		$('.table tr th').removeClass('blue_bg');
		$('.active').removeClass('blue_bg');
		$('.bfont').removeClass('blue_bg');
		
		$('.page-header').removeClass('blue_bg');
		$('.page-header .page-header-menu').removeClass('blue_bg');
		$('.tab-content .nav-pills ul li a').removeClass('blue_bg');
                
                
        //for orange
                $('ul li.active a').removeClass('orange_bg');		
		$('body').removeClass('orange_bg');
		$('div').removeClass('orange_bg');
		$('section').removeClass('orange_bg');
		$('header').removeClass('orange_bg');
		$('footer').removeClass('orange_bg');
		$('nav').removeClass('orange_bg');
		$('ul li').removeClass('orange_bg');
		$('a').removeClass('orange_bg');
		$('button').removeClass('orange_bg');
		$('span').removeClass('orange_bg');
		$('input').removeClass('orange_bg');
		$('strong').removeClass('orange_bg');
		$('p').removeClass('orange_bg');
		$('h1').removeClass('orange_bg');
		$('h2').removeClass('orange_bg');
		$('h3').removeClass('orange_bg');
		$('h4').removeClass('orange_bg');
		$('h5').removeClass('orange_bg');
		$('h6').removeClass('orange_bg');
		$('.calender-list li a').removeClass('orange_bg');
		$('.gt_social_icons li a').removeClass('orange_bg');
		$('.tab-content a').removeClass('orange_bg');
		$('ul li.active a').removeClass('orange_bg');
		$('.table tr td').removeClass('orange_bg');
		$('.table tr th').removeClass('orange_bg');
		$('.active').removeClass('orange_bg');
		$('.ofont').removeClass('orange_bg');
		
		$('.page-header').removeClass('orange_bg');
		$('.page-header .page-header-menu').removeClass('orange_bg');
		$('.tab-content .nav-pills ul li a').removeClass('orange_bg');

                
                
		$('ul li.active a').addClass('black_bg');		
		$('body').addClass('black_bg');
		$('div').addClass('black_bg');
		$('section').addClass('black_bg');
		$('header').addClass('black_bg');
		$('footer').addClass('black_bg');
//		$('nav').addClass('black_bg');
		$('ul li').addClass('black_bg');
		$('a').addClass('black_bg');
		$('button').addClass('black_bg');
		$('span').addClass('black_bg');
		$('input').addClass('black_bg');
		$('strong').addClass('black_bg');
		$('p').addClass('black_bg');
		$('h1').addClass('black_bg');
		$('h2').addClass('black_bg');
		$('h3').addClass('black_bg');
		$('h4').addClass('black_bg');
		$('h5').addClass('black_bg');
		$('h6').addClass('black_bg');
//		$('ul li.active a').addClass('black_bg');
//		$('.active').addClass('black_bg');
		$('.lfont').addClass('white_bg');
//		$('li a:hover').addClass('black_bg');
//		$('.page-header').addClass('black_bg');
		$('.calender-list li a').addClass('black_bg');
		$('.gt_social_icons li a').addClass('black_bg');
		$('.tab-content a').addClass('black_bg');
		$('.table tr td').addClass('black_bg');
		$('.table tr th').addClass('black_bg');
		$('.tab-content .nav-pills ul li a').addClass('black_bg');
                
		$('.lfont a').removeClass('black_bg');
		$('.newboxes-2').removeClass('black_bg');
		$('div.hor-menu').removeClass('black_bg');
		$('div.nav li').removeClass('black_bg');
		$('.menu-dropdown').removeClass('black_bg');
		$('.dropdown-menu li').removeClass('black_bg');
		$('.nav a').removeClass('black_bg');
		$('.blue-menu').removeClass('black_bg');
		$('.blue-menu a').removeClass('black_bg');
		$('.blue-menu .container').removeClass('black_bg');
		$('.iw_service_img').removeClass('black_bg');
		$('nav.quick-nav').removeClass('black_bg');
		$('.quick-nav-overlay').removeClass('black_bg');
                
                
			
		
	});
	$('.lfont a').on('click', function(){
		$(".lfont a").removeAttr("href");
		
		$('ul li.active a').removeClass('black_bg');		
		$('body').removeClass('black_bg');
		$('div').removeClass('black_bg');
		$('section').removeClass('black_bg');
		$('header').removeClass('black_bg');
		$('footer').removeClass('black_bg');
		$('nav').removeClass('black_bg');
		$('ul li').removeClass('black_bg');
		$('a').removeClass('black_bg');
		$('button').removeClass('black_bg');
		$('span').removeClass('black_bg');
		$('input').removeClass('black_bg');
		$('strong').removeClass('black_bg');
		$('p').removeClass('black_bg');
		$('h1').removeClass('black_bg');
		$('h2').removeClass('black_bg');
		$('h3').removeClass('black_bg');
		$('h4').removeClass('black_bg');
		$('h5').removeClass('black_bg');
		$('h6').removeClass('black_bg');
		$('.calender-list li a').removeClass('black_bg');
		$('.gt_social_icons li a').removeClass('black_bg');
		$('.tab-content a').removeClass('black_bg');
		$('ul li.active a').removeClass('black_bg');
		$('.table tr td').removeClass('black_bg');
		$('.table tr th').removeClass('black_bg');
		$('.active').removeClass('black_bg');
		
		$('.page-header').removeClass('black_bg');
		$('.page-header .page-header-menu').removeClass('black_bg');
		$('.tab-content .nav-pills ul li a').removeClass('black_bg');
                
                //for blue
                $('ul li.active a').removeClass('blue_bg');		
		$('body').removeClass('blue_bg');
		$('div').removeClass('blue_bg');
		$('section').removeClass('blue_bg');
		$('header').removeClass('blue_bg');
		$('footer').removeClass('blue_bg');
		$('nav').removeClass('blue_bg');
		$('ul li').removeClass('blue_bg');
		$('a').removeClass('blue_bg');
		$('button').removeClass('blue_bg');
		$('span').removeClass('blue_bg');
		$('input').removeClass('blue_bg');
		$('strong').removeClass('blue_bg');
		$('p').removeClass('blue_bg');
		$('h1').removeClass('blue_bg');
		$('h2').removeClass('blue_bg');
		$('h3').removeClass('blue_bg');
		$('h4').removeClass('blue_bg');
		$('h5').removeClass('blue_bg');
		$('h6').removeClass('blue_bg');
		$('.calender-list li a').removeClass('blue_bg');
		$('.gt_social_icons li a').removeClass('blue_bg');
		$('.tab-content a').removeClass('blue_bg');
		$('ul li.active a').removeClass('blue_bg');
		$('.table tr td').removeClass('blue_bg');
		$('.table tr th').removeClass('blue_bg');
		$('.active').removeClass('blue_bg');
		$('.bfont').removeClass('blue_bg');
		
		$('.page-header').removeClass('blue_bg');
		$('.page-header .page-header-menu').removeClass('blue_bg');
		$('.tab-content .nav-pills ul li a').removeClass('blue_bg');
                
                //for yellow
                $('ul li.active a').removeClass('yellow_bg');		
		$('body').removeClass('yellow_bg');
		$('div').removeClass('yellow_bg');
		$('section').removeClass('yellow_bg');
		$('header').removeClass('yellow_bg');
		$('footer').removeClass('yellow_bg');
		$('nav').removeClass('yellow_bg');
		$('ul li').removeClass('yellow_bg');
		$('a').removeClass('yellow_bg');
		$('button').removeClass('yellow_bg');
		$('span').removeClass('yellow_bg');
		$('input').removeClass('yellow_bg');
		$('strong').removeClass('yellow_bg');
		$('p').removeClass('yellow_bg');
		$('h1').removeClass('yellow_bg');
		$('h2').removeClass('yellow_bg');
		$('h3').removeClass('yellow_bg');
		$('h4').removeClass('yellow_bg');
		$('h5').removeClass('yellow_bg');
		$('h6').removeClass('yellow_bg');
		$('.calender-list li a').removeClass('yellow_bg');
		$('.gt_social_icons li a').removeClass('yellow_bg');
		$('.tab-content a').removeClass('yellow_bg');
		$('ul li.active a').removeClass('yellow_bg');
		$('.table tr td').removeClass('yellow_bg');
		$('.table tr th').removeClass('yellow_bg');
		$('.active').removeClass('yellow_bg');
		$('.yfont').removeClass('yellow_bg');
		
		$('.page-header').removeClass('yellow_bg');
		$('.page-header .page-header-menu').removeClass('yellow_bg');
		$('.tab-content .nav-pills ul li a').removeClass('yellow_bg');
                
                //for orange
                $('ul li.active a').removeClass('orange_bg');		
		$('body').removeClass('orange_bg');
		$('div').removeClass('orange_bg');
		$('section').removeClass('orange_bg');
		$('header').removeClass('orange_bg');
		$('footer').removeClass('orange_bg');
		$('nav').removeClass('orange_bg');
		$('ul li').removeClass('orange_bg');
		$('a').removeClass('orange_bg');
		$('button').removeClass('orange_bg');
		$('span').removeClass('orange_bg');
		$('input').removeClass('orange_bg');
		$('strong').removeClass('orange_bg');
		$('p').removeClass('orange_bg');
		$('h1').removeClass('orange_bg');
		$('h2').removeClass('orange_bg');
		$('h3').removeClass('orange_bg');
		$('h4').removeClass('orange_bg');
		$('h5').removeClass('orange_bg');
		$('h6').removeClass('orange_bg');
		$('.calender-list li a').removeClass('orange_bg');
		$('.gt_social_icons li a').removeClass('orange_bg');
		$('.tab-content a').removeClass('orange_bg');
		$('ul li.active a').removeClass('orange_bg');
		$('.table tr td').removeClass('orange_bg');
		$('.table tr th').removeClass('orange_bg');
		$('.active').removeClass('orange_bg');
		$('.ofont').removeClass('orange_bg');
		
		$('.page-header').removeClass('orange_bg');
		$('.page-header .page-header-menu').removeClass('orange_bg');
		$('.tab-content .nav-pills ul li a').removeClass('orange_bg');
                
		
	});
 
        $('.yfont a').on('click', function(){
		$(".yfont a").removeAttr("href");
                
                
                $('.dfont').removeClass('yellow_bg');
		$('.dfont a').removeClass('yellow_bg');
                //for black
                $('ul li.active a').removeClass('black_bg');		
		$('body').removeClass('black_bg');
		$('div').removeClass('black_bg');
		$('section').removeClass('black_bg');
		$('header').removeClass('black_bg');
		$('footer').removeClass('black_bg');
		$('nav').removeClass('black_bg');
		$('ul li').removeClass('black_bg');
		$('a').removeClass('black_bg');
		$('button').removeClass('black_bg');
		$('span').removeClass('black_bg');
		$('input').removeClass('black_bg');
		$('strong').removeClass('black_bg');
		$('p').removeClass('black_bg');
		$('h1').removeClass('black_bg');
		$('h2').removeClass('black_bg');
		$('h3').removeClass('black_bg');
		$('h4').removeClass('black_bg');
		$('h5').removeClass('black_bg');
		$('h6').removeClass('black_bg');
		$('.calender-list li a').removeClass('black_bg');
		$('.gt_social_icons li a').removeClass('black_bg');
		$('.tab-content a').removeClass('black_bg');
		$('ul li.active a').removeClass('black_bg');
		$('.table tr td').removeClass('black_bg');
		$('.table tr th').removeClass('black_bg');
		$('.active').removeClass('black_bg');
		$('.dfont').removeClass('yellow_bg');
		
		$('.page-header').removeClass('black_bg');
		$('.page-header .page-header-menu').removeClass('black_bg');
		$('.tab-content .nav-pills ul li a').removeClass('black_bg');

//		$('ul li.active a').addClass('yellow_bg');		
		$('body').addClass('yellow_bg');
		$('div').addClass('yellow_bg');
		$('section').addClass('yellow_bg');
		$('header').addClass('yellow_bg');
		$('footer').addClass('yellow_bg');
//		$('nav').addClass('yellow_bg');
//		$('ul li').addClass('yellow_bg');
//		$('a').addClass('yellow_bg');
		$('button').addClass('yellow_bg');
		$('span').addClass('yellow_bg');
		$('input').addClass('yellow_bg');
		$('strong').addClass('yellow_bg');
		$('p').addClass('yellow_bg');
		$('h1').addClass('yellow_bg');
		$('h2').addClass('yellow_bg');
		$('h3').addClass('yellow_bg');
		$('h4').addClass('yellow_bg');
		$('h5').addClass('yellow_bg');
		$('h6').addClass('yellow_bg');
//		$('ul li.active a').addClass('yellow_bg');
//		$('.active').addClass('yellow_bg');
		$('.dfont').addClass('black_bg');
		$('.lfont').addClass('white_bg');
		$('li a:hover').addClass('black_bg');
		$('.page-header').addClass('yellow_bg');
		$('.calender-list li a').addClass('yellow_bg');
		$('.gt_social_icons li a').addClass('yellow_bg');
		$('.tab-content a').addClass('yellow_bg');
		$('.table tr td').addClass('yellow_bg');
		$('.table tr th').addClass('yellow_bg');
		$('.tab-content .nav-pills ul li a').addClass('yellow_bg');
                
               
                
                //for blue
                $('ul li.active a').removeClass('blue_bg');		
		$('body').removeClass('blue_bg');
		$('div').removeClass('blue_bg');
		$('section').removeClass('blue_bg');
		$('header').removeClass('blue_bg');
		$('footer').removeClass('blue_bg');
		$('nav').removeClass('blue_bg');
		$('ul li').removeClass('blue_bg');
		$('a').removeClass('blue_bg');
		$('button').removeClass('blue_bg');
		$('span').removeClass('blue_bg');
		$('input').removeClass('blue_bg');
		$('strong').removeClass('blue_bg');
		$('p').removeClass('blue_bg');
		$('h1').removeClass('blue_bg');
		$('h2').removeClass('blue_bg');
		$('h3').removeClass('blue_bg');
		$('h4').removeClass('blue_bg');
		$('h5').removeClass('blue_bg');
		$('h6').removeClass('blue_bg');
		$('.calender-list li a').removeClass('blue_bg');
		$('.gt_social_icons li a').removeClass('blue_bg');
		$('.tab-content a').removeClass('blue_bg');
		$('ul li.active a').removeClass('blue_bg');
		$('.table tr td').removeClass('blue_bg');
		$('.table tr th').removeClass('blue_bg');
		$('.active').removeClass('blue_bg');
		$('.bfont').removeClass('blue_bg');
		
		$('.page-header').removeClass('blue_bg');
		$('.page-header .page-header-menu').removeClass('blue_bg');
		$('.tab-content .nav-pills ul li a').removeClass('blue_bg');
                
                                
                //for orange
                $('ul li.active a').removeClass('orange_bg');		
		$('body').removeClass('orange_bg');
		$('div').removeClass('orange_bg');
		$('section').removeClass('orange_bg');
		$('header').removeClass('orange_bg');
		$('footer').removeClass('orange_bg');
		$('nav').removeClass('orange_bg');
		$('ul li').removeClass('orange_bg');
		$('a').removeClass('orange_bg');
		$('button').removeClass('orange_bg');
		$('span').removeClass('orange_bg');
		$('input').removeClass('orange_bg');
		$('strong').removeClass('orange_bg');
		$('p').removeClass('orange_bg');
		$('h1').removeClass('orange_bg');
		$('h2').removeClass('orange_bg');
		$('h3').removeClass('orange_bg');
		$('h4').removeClass('orange_bg');
		$('h5').removeClass('orange_bg');
		$('h6').removeClass('orange_bg');
		$('.calender-list li a').removeClass('orange_bg');
		$('.gt_social_icons li a').removeClass('orange_bg');
		$('.tab-content a').removeClass('orange_bg');
		$('ul li.active a').removeClass('orange_bg');
		$('.table tr td').removeClass('orange_bg');
		$('.table tr th').removeClass('orange_bg');
		$('.active').removeClass('orange_bg');
		$('.ofont').removeClass('orange_bg');
		
		$('.page-header').removeClass('orange_bg');
		$('.page-header .page-header-menu').removeClass('orange_bg');
		$('.tab-content .nav-pills ul li a').removeClass('orange_bg');
		
		
		
	});
        
        $('.bfont a').on('click', function(){
		$(".bfont a").removeAttr("href");

//		$('ul li.active a').addClass('blue_bg');		
		$('body').addClass('blue_bg');
		$('div').addClass('blue_bg');
		$('section').addClass('blue_bg');
		$('header').addClass('blue_bg');
		$('footer').addClass('blue_bg');
//		$('nav').addClass('blue_bg');
//		$('ul li').addClass('blue_bg');
//		$('a').addClass('blue_bg');
		$('button').addClass('blue_bg');
		$('span').addClass('blue_bg');
		$('input').addClass('blue_bg');
		$('strong').addClass('blue_bg');
		$('p').addClass('blue_bg');
		$('h1').addClass('blue_bg');
		$('h2').addClass('blue_bg');
		$('h3').addClass('blue_bg');
		$('h4').addClass('blue_bg');
		$('h5').addClass('blue_bg');
		$('h6').addClass('blue_bg');
		$('ul li.active a').addClass('blue_bg');
		$('.active').addClass('black_bg');
		$('.lfont').addClass('white_bg');
                
                $('.bfont').addClass('blue_bg');
                
//		$('li a:hover').addClass('blue_bg');
		$('.page-header').addClass('blue_bg');
		$('.calender-list li a').addClass('blue_bg');
		$('.gt_social_icons li a').addClass('blue_bg');
		$('.tab-content a').addClass('blue_bg');
		$('.table tr td').addClass('blue_bg');
		$('.table tr th').addClass('blue_bg');
		$('.tab-content .nav-pills ul li a').addClass('blue_bg');
		
                //for black
                $('ul li.active a').removeClass('black_bg');		
		$('body').removeClass('black_bg');
		$('div').removeClass('black_bg');
		$('section').removeClass('black_bg');
		$('header').removeClass('black_bg');
		$('footer').removeClass('black_bg');
		$('nav').removeClass('black_bg');
		$('ul li').removeClass('black_bg');
		$('a').removeClass('black_bg');
		$('button').removeClass('black_bg');
		$('span').removeClass('black_bg');
		$('input').removeClass('black_bg');
		$('strong').removeClass('black_bg');
		$('p').removeClass('black_bg');
		$('h1').removeClass('black_bg');
		$('h2').removeClass('black_bg');
		$('h3').removeClass('black_bg');
		$('h4').removeClass('black_bg');
		$('h5').removeClass('black_bg');
		$('h6').removeClass('black_bg');
		$('.calender-list li a').removeClass('black_bg');
		$('.gt_social_icons li a').removeClass('black_bg');
		$('.tab-content a').removeClass('black_bg');
		$('ul li.active a').removeClass('black_bg');
		$('.table tr td').removeClass('black_bg');
		$('.table tr th').removeClass('black_bg');
		$('.active').removeClass('black_bg');
		$('.bfont').removeClass('white_bg');
		
		$('.page-header').removeClass('black_bg');
		$('.page-header .page-header-menu').removeClass('black_bg');
		$('.tab-content .nav-pills ul li a').removeClass('black_bg');
                
                //for yellow
                $('ul li.active a').removeClass('yellow_bg');		
		$('body').removeClass('yellow_bg');
		$('div').removeClass('yellow_bg');
		$('section').removeClass('yellow_bg');
		$('header').removeClass('yellow_bg');
		$('footer').removeClass('yellow_bg');
		$('nav').removeClass('yellow_bg');
		$('ul li').removeClass('yellow_bg');
		$('a').removeClass('yellow_bg');
		$('button').removeClass('yellow_bg');
		$('span').removeClass('yellow_bg');
		$('input').removeClass('yellow_bg');
		$('strong').removeClass('yellow_bg');
		$('p').removeClass('yellow_bg');
		$('h1').removeClass('yellow_bg');
		$('h2').removeClass('yellow_bg');
		$('h3').removeClass('yellow_bg');
		$('h4').removeClass('yellow_bg');
		$('h5').removeClass('yellow_bg');
		$('h6').removeClass('yellow_bg');
		$('.calender-list li a').removeClass('yellow_bg');
		$('.gt_social_icons li a').removeClass('yellow_bg');
		$('.tab-content a').removeClass('yellow_bg');
		$('ul li.active a').removeClass('yellow_bg');
		$('.table tr td').removeClass('yellow_bg');
		$('.table tr th').removeClass('yellow_bg');
		$('.active').removeClass('yellow_bg');
		$('.yfont').removeClass('yellow_bg');
		
		$('.page-header').removeClass('yellow_bg');
		$('.page-header .page-header-menu').removeClass('yellow_bg');
		$('.tab-content .nav-pills ul li a').removeClass('yellow_bg');
                
                //for orange
                $('ul li.active a').removeClass('orange_bg');		
		$('body').removeClass('orange_bg');
		$('div').removeClass('orange_bg');
		$('section').removeClass('orange_bg');
		$('header').removeClass('orange_bg');
		$('footer').removeClass('orange_bg');
		$('nav').removeClass('orange_bg');
		$('ul li').removeClass('orange_bg');
		$('a').removeClass('orange_bg');
		$('button').removeClass('orange_bg');
		$('span').removeClass('orange_bg');
		$('input').removeClass('orange_bg');
		$('strong').removeClass('orange_bg');
		$('p').removeClass('orange_bg');
		$('h1').removeClass('orange_bg');
		$('h2').removeClass('orange_bg');
		$('h3').removeClass('orange_bg');
		$('h4').removeClass('orange_bg');
		$('h5').removeClass('orange_bg');
		$('h6').removeClass('orange_bg');
		$('.calender-list li a').removeClass('orange_bg');
		$('.gt_social_icons li a').removeClass('orange_bg');
		$('.tab-content a').removeClass('orange_bg');
		$('ul li.active a').removeClass('orange_bg');
		$('.table tr td').removeClass('orange_bg');
		$('.table tr th').removeClass('orange_bg');
		$('.active').removeClass('orange_bg');
		$('.ofont').removeClass('orange_bg');
		
		$('.page-header').removeClass('orange_bg');
		$('.page-header .page-header-menu').removeClass('orange_bg');
		$('.tab-content .nav-pills ul li a').removeClass('orange_bg');
		
	});
        
        $('.ofont a').on('click', function(){
		$(".ofont a").removeAttr("href");

		$('.lfont').addClass('white_bg');
//		$('ul li.active a').addClass('orange_bg');		
		$('body').addClass('orange_bg');
		$('div').addClass('orange_bg');
		$('section').addClass('orange_bg');
		$('header').addClass('orange_bg');
		$('footer').addClass('orange_bg');
//		$('nav').addClass('orange_bg');
//		$('ul li').addClass('orange_bg');
//		$('a').addClass('orange_bg');
		$('button').addClass('orange_bg');
		$('span').addClass('orange_bg');
		$('input').addClass('orange_bg');
		$('strong').addClass('orange_bg');
		$('p').addClass('orange_bg');
		$('h1').addClass('orange_bg');
		$('h2').addClass('orange_bg');
		$('h3').addClass('orange_bg');
		$('h4').addClass('orange_bg');
		$('h5').addClass('orange_bg');
		$('h6').addClass('orange_bg');
//		$('ul li.active a').addClass('orange_bg');
		$('.active').addClass('orange_bg');
		$('.lfont').addClass('white_bg');
                
        $('.ofont').addClass('orange_bg');
        
//		$('li a:hover').addClass('orange_bg');
		$('.page-header').addClass('orange_bg');
		$('.calender-list li a').addClass('orange_bg');
		$('.gt_social_icons li a').addClass('orange_bg');
		$('.tab-content a').addClass('orange_bg');
		$('.table tr td').addClass('orange_bg');
		$('.table tr th').addClass('orange_bg');
		$('.tab-content .nav-pills ul li a').addClass('orange_bg');
		
            //for black
            $('ul li.active a').removeClass('black_bg');		
		$('body').removeClass('black_bg');
		$('div').removeClass('black_bg');
		$('section').removeClass('black_bg');
		$('header').removeClass('black_bg');
		$('footer').removeClass('black_bg');
		$('nav').removeClass('black_bg');
		$('ul li').removeClass('black_bg');
		$('a').removeClass('black_bg');
		$('button').removeClass('black_bg');
		$('span').removeClass('black_bg');
		$('input').removeClass('black_bg');
		$('strong').removeClass('black_bg');
		$('p').removeClass('black_bg');
		$('h1').removeClass('black_bg');
		$('h2').removeClass('black_bg');
		$('h3').removeClass('black_bg');
		$('h4').removeClass('black_bg');
		$('h5').removeClass('black_bg');
		$('h6').removeClass('black_bg');
		$('.calender-list li a').removeClass('black_bg');
		$('.gt_social_icons li a').removeClass('black_bg');
		$('.tab-content a').removeClass('black_bg');
		$('ul li.active a').removeClass('black_bg');
		$('.table tr td').removeClass('black_bg');
		$('.table tr th').removeClass('black_bg');
		$('.active').removeClass('black_bg');
		
		$('.page-header').removeClass('black_bg');
		$('.page-header .page-header-menu').removeClass('black_bg');
		$('.tab-content .nav-pills ul li a').removeClass('black_bg');
                
		//for blue
        $('ul li.active a').removeClass('blue_bg');		
		$('body').removeClass('blue_bg');
		$('div').removeClass('blue_bg');
		$('section').removeClass('blue_bg');
		$('header').removeClass('blue_bg');
		$('footer').removeClass('blue_bg');
		$('nav').removeClass('blue_bg');
		$('ul li').removeClass('blue_bg');
		$('a').removeClass('blue_bg');
		$('button').removeClass('blue_bg');
		$('span').removeClass('blue_bg');
		$('input').removeClass('blue_bg');
		$('strong').removeClass('blue_bg');
		$('p').removeClass('blue_bg');
		$('h1').removeClass('blue_bg');
		$('h2').removeClass('blue_bg');
		$('h3').removeClass('blue_bg');
		$('h4').removeClass('blue_bg');
		$('h5').removeClass('blue_bg');
		$('h6').removeClass('blue_bg');
		$('.calender-list li a').removeClass('blue_bg');
		$('.gt_social_icons li a').removeClass('blue_bg');
		$('.tab-content a').removeClass('blue_bg');
		$('ul li.active a').removeClass('blue_bg');
		$('.table tr td').removeClass('blue_bg');
		$('.table tr th').removeClass('blue_bg');
		$('.active').removeClass('blue_bg');
		$('.yfont').removeClass('blue_bg');
		
		$('.page-header').removeClass('blue_bg');
		$('.page-header .page-header-menu').removeClass('blue_bg');
		$('.tab-content .nav-pills ul li a').removeClass('blue_bg');
                
        //for yellow
        $('ul li.active a').removeClass('yellow_bg');		
		$('body').removeClass('yellow_bg');
		$('div').removeClass('yellow_bg');
		$('section').removeClass('yellow_bg');
		$('header').removeClass('yellow_bg');
		$('footer').removeClass('yellow_bg');
		$('nav').removeClass('yellow_bg');
		$('ul li').removeClass('yellow_bg');
		$('a').removeClass('yellow_bg');
		$('button').removeClass('yellow_bg');
		$('span').removeClass('yellow_bg');
		$('input').removeClass('yellow_bg');
		$('strong').removeClass('yellow_bg');
		$('p').removeClass('yellow_bg');
		$('h1').removeClass('yellow_bg');
		$('h2').removeClass('yellow_bg');
		$('h3').removeClass('yellow_bg');
		$('h4').removeClass('yellow_bg');
		$('h5').removeClass('yellow_bg');
		$('h6').removeClass('yellow_bg');
		$('.calender-list li a').removeClass('yellow_bg');
		$('.gt_social_icons li a').removeClass('yellow_bg');
		$('.tab-content a').removeClass('yellow_bg');
		$('ul li.active a').removeClass('yellow_bg');
		$('.table tr td').removeClass('yellow_bg');
		$('.table tr th').removeClass('yellow_bg');
		$('.active').removeClass('yellow_bg');
		$('.yfont').removeClass('yellow_bg');
		
		$('.page-header').removeClass('yellow_bg');
		$('.page-header .page-header-menu').removeClass('yellow_bg');
		$('.tab-content .nav-pills ul li a').removeClass('yellow_bg');
                
		
	});
        
});


/* =========================================================
Global Tabindex - Table
============================================================ */
// $(document).ready(function() {		
// 	$('#mainContainer').addClass('tab_index');
// 	var SomeFruitsList=$("body.tab_index a, input, button, h1, h2, h3, h4, h6, strong, select, textarea, iframe, th, td");
// 	var tabindex = 0;
// 	SomeFruitsList.each(function() {
// 	// add tab index number to each list items
// 	tabindex++;
// 	$(this).attr("tabindex",tabindex);
// 	$(this).append(''+'')
// 	})
// });

//marquee - pause button
// Create the button element
var button = document.createElement('button');
button.id = 'btnpls';
button.className = 'pls-btn';

var icon = document.createElement('i');
icon.id = 'icon';
icon.className = 'fa fa-pause';
button.appendChild(icon);

// Append the button to the header marquee
var headerMarquee = document.querySelector('.header-marquee');
if (headerMarquee) {
	headerMarquee.appendChild(button);
}

var marquee = document.querySelector('#marquee-horizontal marquee');
var isScrolling = true; // Track the scrolling state

button.addEventListener('click', function() {
	if (isScrolling) {
		if (typeof marquee.stop === 'function') {
			marquee.stop(); // Stop the marquee
		}
		icon.classList.remove('fa-pause');
		icon.classList.add('fa-play'); // Change icon to play
	} else {
		if (typeof marquee.start === 'function') {
			marquee.start(); // Start the marquee
		}
		icon.classList.remove('fa-play');
		icon.classList.add('fa-pause'); // Change icon to pause
	}
	isScrolling = !isScrolling; // Toggle the state
});
