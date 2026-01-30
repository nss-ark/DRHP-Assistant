/* ============================================================================
	- Description : Theme utility functions
============================================================================= */
// UTILS
// -------------------------------------------------
var htmlMap = {"&": "&amp;","<": "&lt;",">": "&gt;",'"': '&quot;',"'": '&#39;',"/": '&#x2F;'};

function toJsonFormat(str) {
	str = str.replace(/([a-zA-Z0-9]+?):/g, '"$1":');
	str= str.replace(/:(?!true|false)([a-zA-Z]+)/g, ':"$1"');
	str = str.replace(/'/g, '"');
	return str;
}

function jsonify(str) {
	str = toJsonFormat(str);
	return jQuery.parseJSON(str);
}

function escapeHtml(string) {
	return String(string).replace(/[&<>"'\/]/g, function (s) {
		return htmlMap[s];
	});
}

// PRELOADER
// -------------------------------------------------
$(window).load(function() {
	$('.page-preloader .anim').fadeOut(); 
	$('.page-preloader').delay(350).fadeOut();
	$('body').delay(350).queue(function() {
		$(this).removeClass("preload");
	});
})


$().ready(function() {
	
	/* NAV TOGGLER
	// ------------------------------------------------- */
	var triggerH = $(".nav-top").height() + $(".main-header").height();
	var toggleEl = $(".nav-bottom");
	
	function autoToggleNav() {
		triggerH = $(".nav-top").height() + $(".main-header").height();
		var toggleClass = "fixed";
		
		if($(window).width() > 640 && window['dontToggle'] == undefined) {
			if (window.scrollY > triggerH) {
				toggleEl.addClass(toggleClass);
				} else {
				toggleEl.removeClass(toggleClass);
			}
		}
		
		
	}
	
	autoToggleNav();
	
	$(window).scroll(function() {
		autoToggleNav();
		
	});
	
	// rare moments when switching between screens
	$(window).resize(function() {
		autoToggleNav();
	});
	
	// PRETTY PHOTO
	// -------------------------------------------------
	$("a[data-gal^='prettyPhoto']").prettyPhoto({hook:'data-gal', overlay_gallery:false, social_tools:false});
	
	// CODE FORMATTER
	// -------------------------------------------------
	$(".format-code").each(function() {
		var cleanHtml = escapeHtml($(this).html());
		$(this).html(cleanHtml);
	});
	
	$(".hl-code").each(function(i, block) {
		hljs.highlightBlock(block);
	});
	
	// UL TOGGLE
	// -------------------------------------------------
	$( ".ul-toggle li" ).click(function() {
		$(this).toggleClass('active').find("ul").toggle( "slow");
		
	});
	
	// BOOTSTRAP TOGGLE
	// -------------------------------------------------
	$("[data-keep-open=true]").click(function(e) {
		e.stopPropagation();
	});
	
	// BOOTSTRAP MODAL
	// -------------------------------------------------
	$("[data-call=bs-modal]").each(function(e) {
		
		var dataOptions = $(this).attr("data-options");
		
		if(dataOptions) {
			var opts = jsonify(dataOptions);
			$(this).modal(opts);
		}
	});
	
});

// PRODUCT TOGGLE
// -------------------------------------------------
function changeView(view) {
	switch (view) {
		case "grid":
		$('.product-grid').removeClass('product-listview');
		$('.product-grid > div').removeClass('reset-col');
		
		
		
		break;
		case "list":
		$('.product-grid').addClass('product-listview');
		$('.product-grid > div').addClass('reset-col');
		
		break;	
	}
}

$('.step_wrapper').on('click','.step_box',function () {
    $('.step_box').removeClass('selected');
    $(this).addClass('selected')
});

// searchbox
// -------------------------------------------------
$(document).ready(function(){
	var submitIcon = $('.searchbox-icon');
	var inputBox = $('.searchbox-input');
	var searchBox = $('.searchbox');
	var isOpen = false;
	submitIcon.click(function(){
		if(isOpen == false){
			searchBox.addClass('searchbox-open');
			inputBox.focus();
			isOpen = true;
			} else {
			searchBox.removeClass('searchbox-open');
			inputBox.focusout();
			isOpen = false;
		}
	});  
	submitIcon.mouseup(function(){
		return false;
	});
	searchBox.mouseup(function(){
		return false;
	});
	$(document).mouseup(function(){
		if(isOpen == true){
			$('.searchbox-icon').css('display','block');
			submitIcon.click();
		}
	});
});
function buttonUp(){
	var inputVal = $('.searchbox-input').val();
	inputVal = $.trim(inputVal).length;
	if( inputVal !== 0){
		$('.searchbox-icon').css('display','none');
		} else {
		$('.searchbox-input').val('');
		$('.searchbox-icon').css('display','block');
	}
}

// searchbox show and hide
// -------------------------------------------------	
function toggle_visibility(id) {
	var e = document.getElementById(id);
	if(e.style.display == 'block')
	e.style.display = 'none';
	else
	e.style.display = 'block';
}


// searchbox show and hide 2
// -------------------------------------------------	
function Show_Div(Div_id) {
	if (false == $(Div_id).is(':visible')) {
		$(Div_id).show(250);
	}
	else {
		$(Div_id).hide(250);
	}
}			




// filter for product-listing
// -------------------------------------------------	
/* $(document).ready(function(){
	$("#nav-mobile").html($("#nav-main").html());
	$("#nav-trigger span").click(function(){
		if ($("nav#nav-mobile ul").hasClass("expanded")) {
			$("nav#nav-mobile ul.expanded").removeClass("expanded").slideUp(250);
			$(this).removeClass("open");
			} 
		else {		
			$("nav#nav-mobile ul").addClass("expanded").slideDown(250);			
			$(".news_active ul.expanded").removeClass("expanded").slideUp(250);
			$(this).addClass("open");
		}		
	}); */

$(document).ready(function(){
	$("#nav-mobile").html($("#nav-main").html());
	$("#nav-trigger span").click(function(){
		if ($("nav#nav-mobile ul").hasClass("expanded")) {
			$("nav#nav-mobile ul.expanded").removeClass("expanded").slideUp(250);		
			$(this).removeClass("open");
			} 
		else {
			$("nav#nav-mobile ul").addClass("expanded").slideDown(250);
			$(".news_active ul.expanded").removeClass("expanded").slideUp(250);
			$(this).addClass("open");
		}			
	});
});
	
	/* $(".news_active span").click(function(){
		if ($(".news_active ul").hasClass("expanded")) {
			$(".news_active ul.expanded").removeClass("expanded").slideUp(250);
			$(this).removeClass("open");
			} 
		else {
			$(".news_active ul").addClass("expanded").slideDown(250);
			$(this).addClass("open");
		}
		
	});
	}); */


// info detail
// -------------------------------------------------
$( function()
{
    var targets = $( '[rel~=tooltip]' ),
	target  = false,
	tooltip = false,
	title   = false;
	
    targets.bind( 'mouseenter', function()
    {
        target  = $( this );
        tip     = target.attr( 'title' );
        tooltip = $( '<div id="tooltip"></div>' );
		
        if( !tip || tip == '' )
		return false;
		
        target.removeAttr( 'title' );
        tooltip.css( 'opacity', 0 )
		.html( tip )
		.appendTo( 'body' );
		
        var init_tooltip = function()
        {
            if( $( window ).width() < tooltip.outerWidth() * 1.5 )
			tooltip.css( 'max-width', $( window ).width() / 2 );
            else
			tooltip.css( 'max-width', 340 );
			
            var pos_left = target.offset().left + ( target.outerWidth() / 2 ) - ( tooltip.outerWidth() / 2 ),
			pos_top  = target.offset().top - tooltip.outerHeight() - 20;
			
            if( pos_left < 0 )
            {
                pos_left = target.offset().left + target.outerWidth() / 2 - 20;
                tooltip.addClass( 'left' );
			}
            else
			tooltip.removeClass( 'left' );
			
            if( pos_left + tooltip.outerWidth() > $( window ).width() )
            {
                pos_left = target.offset().left - tooltip.outerWidth() + target.outerWidth() / 2 + 20;
                tooltip.addClass( 'right' );
			}
            else
			tooltip.removeClass( 'right' );
			
            if( pos_top < 0 )
            {
                var pos_top  = target.offset().top + target.outerHeight();
                tooltip.addClass( 'top' );
			}
            else
			tooltip.removeClass( 'top' );
			
            tooltip.css( { left: pos_left, top: pos_top } )
			.animate( { top: '+=10', opacity: 1 }, 50 );
		};
		
        init_tooltip();
        $( window ).resize( init_tooltip );
		
        var remove_tooltip = function()
        {
            tooltip.animate( { top: '-=10', opacity: 0 }, 50, function()
            {
                $( this ).remove();
			});
			
            target.attr( 'title', tip );
		};
		
        target.bind( 'mouseleave', remove_tooltip );
        tooltip.bind( 'click', remove_tooltip );
	});
});
