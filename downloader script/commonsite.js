function external_alert()
{
         return confirm("You are about to navigate to an external website");
}
function getHTTPObject()
{
    var xmlhttp;
    if (window.XMLHttpRequest)
    {
        xmlhttp = new XMLHttpRequest();
    }
    else if (window.ActiveXObject)
    {
        xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
    }
    return xmlhttp;
}
function trim(stringToTrim)
{
    return stringToTrim.replace(/^\s+|\s+$/g,"");
}

function checkEmailAddress(field)
{
    if(field.value.indexOf('@')==0)
    {
        alert('Please enter a valid e-mail address.');
        field.focus();
        field.select();
        return false;
    }
    else
    {
        var goodEmail = field.value.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
        if (goodEmail)
        {
            if(field.value.indexOf('@-') != -1)
            {
            	alert('Please enter a valid e-mail address.');
                field.focus();
                field.select();
                return false;
            }
            return true;
        }
        else
        {
            alert('Please enter a valid e-mail address.');
            field.focus();
            field.select();
            return false;
        }
   }
}

function checkEmailAddressWA(field)
{
    if(field.value.indexOf('@')==0)
    {        
        field.focus();
        field.select();
        return false;
    }
    else
    {
        var goodEmail = field.value.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
        if (goodEmail)
        {
            if(field.value.indexOf('@-') != -1)
            {            	
                field.focus();
                field.select();
                return false;
            }
            return true;
        }
        else
        {            
            field.focus();
            field.select();
            return false;
        }
   }
}

function getmarquee()
{
    if(document.getElementById('marqueeDiv') || document.getElementById('marquee-horizontal'))
    {
        var url = "/sebiweb/ajax/home/marquee.jsp";
        var httploc = getHTTPObject();
        var getstr = "";
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    if(document.getElementById('marqueeDiv'))
                    {
                        document.getElementById('marqueeDiv').innerHTML = ("<marquee scrollamount='2' onmouseover='this.stop();' onfocus='this.stop();' onmouseout='this.start();' onblur='this.start();' onmouseover=\"this.setAttribute('scrollamount', 0, 0);\" onfocus=\"this.setAttribute('scrollamount', 0, 0);\" onmouseout=\"this.setAttribute('scrollamount', 2, 0);\" onblur=\"this.setAttribute('scrollamount', 2, 0);\">"+response+"</marquee>");
                    }
					else if (document.getElementById('marquee-horizontal'))
					{
						document.getElementById('marquee-horizontal').innerHTML = ("<marquee scrollamount='2' onmouseover='this.stop();' onfocus='this.stop();' onmouseout='this.start();' onblur='this.start();' onmouseover=\"this.setAttribute('scrollamount', 0, 0);\" onfocus=\"this.setAttribute('scrollamount', 0, 0);\" onmouseout=\"this.setAttribute('scrollamount', 2, 0);\" onblur=\"this.setAttribute('scrollamount', 2, 0);\">"+response+"</marquee>");
					}

					// $('#mainContainer').addClass('tab_index');
					// var SomeFruitsList=$("body.tab_index a, input, button, h1, h2, h3, h4, h5, h6, strong, select, marquee, textarea, iframe, th, td");
					// var tabindex = 0;
					// SomeFruitsList.each(function() {
					// // add tab index number to each list items
					// tabindex++;
					// $(this).attr("tabindex",tabindex);
					// $(this).append(''+'')
					// }) 
					
                }
            }
        };
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.send(getstr);
    }
}

function chcklogin()
{
    if(document.getElementById('loginDiv'))
    {
        var url = "/sebiweb/ajax/home/checklogin.jsp";
        var httploc = getHTTPObject();
        var getstr = "";
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    response = trim(response);

                    var arr = new Array();
                    arr = response.split('#@#');
                    var v1 = arr[0];
                    var v2 = arr[1];
                    var v3 = arr[2];
                    if(document.getElementById('loginDiv'))
                    {
                        document.getElementById('loginDiv').innerHTML = "";
                        document.getElementById('loginDiv').innerHTML = v1;
                    }
                    if(trim(v2) != "NA" && trim(v2) != "" && trim(v2) != 'undefined')
                    {
                        if(document.forms[0].loginEmail)
                            document.forms[0].loginEmail.value=v2;
                        if(document.forms[0].loginPassword)
                            document.forms[0].loginPassword.value=v3;
                        document.forms[0].ckvalue.checked = true;
                    }
					else
					{
						if(document.forms[0].loginEmail)
                            document.forms[0].loginEmail.value="";
                        if(document.forms[0].loginPassword)
                            document.forms[0].loginPassword.value="";
                        document.forms[0].ckvalue.checked = false;
					}
                }
            }
        };
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.send(getstr);
    }
}
var url_login = "/sebiweb/ajax/home/login.jsp";
var url_forgot = "/sebiweb/ajax/home/forgot.jsp";
function checkEmail()
{
    if(document.forms[0].loginEmail.value == "" )
    {
        alert('Please enter user name');
        document.forms[0].loginEmail.focus();
        return false;
    }
    else
    {
        if (!checkEmailAddress(document.forms[0].loginEmail))
        {
            return false;
        }
    }
	if(removeSpaces(document.forms[0].cap_login.value) == "")
    {
        alert("Please enter captcha.");
        document.forms[0].cap_login.focus();
        return false;
    }
    if(removeSpaces(document.getElementById('txtCaptcha_login').value) != removeSpaces(document.forms[0].cap_login.value))
    {
        alert("Captcha does not match.");
        DrawCaptchaLogin();
        document.forms[0].cap_login.value = "";
        document.forms[0].cap_login.focus();
        return false;
    }
    return true;
}
function forgetPassword()
{
    if(checkEmail())
    {
        var httploc = getHTTPObject();
        var v1 = document.forms[0].loginEmail.value;
        var getstr = "Username=" + v1;
		getstr += "&cap_reg="+document.forms[0].cap_login.value;
        httploc.open("POST", url_forgot, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    var val = response;
                    if(trim(val) == 'S1')
                    {
                        alert("Password has been sent to your email.");	
						$('#loginModal .close').click();
                    }
                    else if (trim(val) == 'S2')
                    {
                        alert("You are not an approved user. Please contact SEBI.");
                    }
					else if (trim(val) == 'S4')
                    {
                        alert("Captcha does not match.");
                    }
                    else
                    {
                        alert('Password not send. please contact SEBI.');
                    }
                    document.getElementById('forDiv').innerHTML = "<a title='Forgot Password' href='javascript:forgetPassword();' class=\"forgot_pass\">Forgot Password</a> | <a title='Register' href='/sebiweb/home/HomeAction.do?doRegister=yes' class='forgot_pass'>Register</a>";
					DrawCaptchaLogin();
                }
            }
        };
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.send(getstr);
		document.getElementById('ajax_cat').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading_submit.gif' align='absmiddle'/>Please wait. Loading...</div>";
    }
}
function checkLogin()
{
    if(document.forms[0].loginEmail.value == "")
    {
        alert('Please enter user name');
        document.forms[0].loginEmail.focus();
        return false;
    }
    else if(document.forms[0].loginEmail.value != "")
    {
        if (!checkEmailAddress(document.forms[0].loginEmail))
        {
            return false;
        }
    }
    if(document.forms[0].loginPassword.value == "")
    {
        alert("Password field can not be empty.");
        document.forms[0].loginPassword.focus();
        return false;
    }
	if(removeSpaces(document.forms[0].cap_login.value) == "")
    {
        alert("Please enter captcha.");
        document.forms[0].cap_login.focus();
        return false;
    }
    if(removeSpaces(document.getElementById('txtCaptcha_login').value) != removeSpaces(document.forms[0].cap_login.value))
    {
        alert("Captcha does not match.");
        DrawCaptchaLogin();
        document.forms[0].cap_login.value = "";
        document.forms[0].cap_login.focus();
        return false;
    }
    return true;
}
function submitLogin()
{
    if(checkLogin())
    {
        document.forms[0].action = "/sebiweb/home/HomeAction.do?doLoginSubmit=yes";
		document.forms[0].submit();
    }
}

function resetLoginForm()
{
	document.forms[0].reset();
}

function submitLoginKey(e)
{
	var key=e.keyCode || e.which;
    if (key==13)
    {
		e.preventDefault(); 
		submitLogin();
	}
}

function setmenu(tp)
{
	for(i = 1; i  <= 7; i++)
	{
		if(eval(i) == tp)
		{
			document.getElementById("menu"+i).className="active1";
		}
		else
		{
		  document.getElementById("menu"+i).className="";
		}
     }
}

function setleftmenu(tp)
{
	for(i = 1; i  <= 10; i++)
	{
		if(document.getElementById("leftsectionmenu"+i))
		{
			if(eval(i) == tp)
				document.getElementById("leftsectionmenu"+i).className="active1";
			else
				document.getElementById("leftsectionmenu"+i).className="";
		}
	}
}

function sendmail(moduleno, id, link)
{
    if(link == "")
        link = window.location.href;
    document.forms[0].moduleNo.value = moduleno;
    document.forms[0].moduleId.value = id;
    document.forms[0].link.value = link;
    document.forms[0].yourName.value = "";
    document.forms[0].friendName.value = "";
    document.forms[0].friendEmail.value = "";
    document.forms[0].mailmessage.value = "";
	DrawCaptchaEmail();
}

function checkFrd()
{
    if(eval(document.forms[0].moduleId.value) <= 0 && eval(document.forms[0].moduleNo.value) != 100)
    {
        alert('Please try again later.');
        return false;
    }
    
    if(document.forms[0].friendName.value == '')
    {
        alert('Please enter name of your friend.');
        document.forms[0].friendName.focus();
        return false;
    }
    if(document.forms[0].friendEmail.value == '')
    {
        alert('Please enter email id of your friend.');
        document.forms[0].friendEmail.focus();
        return false;
    }
    else
    {
        if (!checkEmailAddress(document.forms[0].friendEmail))
        {
            return false;
        }
    }
	if(removeSpaces(document.forms[0].cap_email.value) == "")
    {
        alert("Please enter captcha.");
        document.forms[0].cap_email.focus();
        return false;
    }
    if(removeSpaces(document.forms[0].txtCaptcha_email.value) != removeSpaces(document.forms[0].cap_email.value))
    {
        alert("Captcha does not macth.");
        DrawCaptchaEmail();
        document.forms[0].cap_email.value = "";
        document.forms[0].cap_email.focus();
        return false;
    }
    return true;
}

function resetMailForm()
{
	document.forms[0].yourName.value = "";
    document.forms[0].friendName.value = "";
	document.forms[0].friendEmail.value = "";
	document.forms[0].mailmessage.value = "";
	DrawCaptchaEmail();
}

function submitMailForm()
{
    if (checkFrd())
    {
        var moduleno = document.forms[0].moduleNo.value;
        var moduleId = document.forms[0].moduleId.value;
        var yourName = document.forms[0].yourName.value;
        var friendName = document.forms[0].friendName.value;
        var friendEmail = document.forms[0].friendEmail.value;
        var mailmessage = document.forms[0].mailmessage.value;
		var cap_reg = document.forms[0].cap_email.value;
		var linktitle = document.title;
        var link = document.forms[0].link.value;

        var url = "/sebiweb/ajax/home/sendmail.jsp";
        var httpinst = getHTTPObject();
        var getstr = "moduleno="+moduleno;
        getstr += "&moduleId="+moduleId;
        getstr += "&yourName="+escape(yourName);
        getstr += "&friendName="+escape(friendName);
        getstr += "&friendEmail="+escape(friendEmail);
        getstr += "&mailmessage="+escape(mailmessage);
        getstr += "&link="+escape(link);
		getstr += "&linktitle="+escape(linktitle);
		getstr += "&cap_reg="+escape(cap_reg);
        httpinst.open("POST", url, true);
        httpinst.onreadystatechange = function()
        {
            if (httpinst.readyState == 4)
            {
                if(httpinst.status == 200)
                {
                    var response = httpinst.responseText;
                    var arr = response.split("##");
                    var v1 = arr[0];
                    var v2 = arr[1];
                    if(trim(v1) == "No")
                    {
                        alert(v2);
						DrawCaptchaEmail();
                    }
                    else
                    {
                        alert(trim(v2));
                        document.forms[0].moduleNo.value = "-1";
                        document.forms[0].moduleId.value = "";
                        document.forms[0].yourName.value = "";
                        document.forms[0].friendName.value = "";
                        document.forms[0].friendEmail.value = "";
                        document.forms[0].mailmessage.value = "";
                        document.forms[0].link.value = "";
						document.forms[0].cap_email.value = "";
						DrawCaptchaEmail();
						$('#mailModalClose').click();	  //$('#mailModal .close').click();				
                    }
                }
            }
        };
        httpinst.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httpinst.send(getstr);
    }
}


	(function(d, s, id) {
		var js, fjs = d.getElementsByTagName(s)[0];
		if (d.getElementById(id)) return;
		js = d.createElement(s); js.id = id;
		js.src = '//connect.facebook.net/en_US/sdk.js#xfbml=1&version=v2.7&appId=857448441053340';
		fjs.parentNode.insertBefore(js, fjs);
	}(document, 'script', 'facebook-jssdk'));

	function sharemethod(tp, url, title, moduleno, mid)
	{
        DrawCaptchaEmail();
        if(moduleno == -1)
        {
            if(document.forms[0].mno)
                moduleno = document.forms[0].mno.value;
        }
        if(mid == -1)
        {
            switch (eval(moduleno))
            {
				case 22 : mid = document.forms[0].committeeId.value; break;
                case 24 : mid = document.forms[0].entryId.value; break;
                case 25 : mid = document.forms[0].departmentId.value; break; //department overview
                case 26 : mid = document.forms[0].departmentId.value; break; //department division
                case 27 : mid = document.forms[0].departmentId.value; break; //department contact
                case 28 : mid = document.forms[0].departmentId.value; break; //department articles
                case 29 : mid = document.forms[0].departmentId.value; break; //department benchmark
                case 30 : mid = document.forms[0].departmentId.value; break; //department rules & regulation
                case 31 : mid = document.forms[0].departmentId.value; break; //department committee
                case 32 : mid = document.forms[0].departmentId.value; break; //department faq
                case 33 : mid = document.forms[0].departmentId.value; break; //department fsb
                case 34 : mid = document.forms[0].departmentId.value; break; //department iosco
                case 35 : mid = document.forms[0].departmentId.value; break; //department mmou
                case 36 : mid = document.forms[0].departmentId.value; break; //department bilateral
                case 37 : mid = document.forms[0].departmentId.value; break; //department bilateralList
                case 38 : mid = document.forms[0].departmentId.value; break; //department cfc
                case 39 : mid = document.forms[0].departmentId.value; break; //department career
                case 40 : mid = document.forms[0].departmentId.value; break; //department media
                case 41 : mid = document.forms[0].departmentId.value; break; //department circular
                case 42 : mid = document.forms[0].departmentId.value; break; //department search-intm
                case 43 : mid = document.forms[0].intmId.value; break; //recognized intm
                case 44 : mid = document.forms[0].mfId.value; break; //mutual fund
                default: mid = 0; break;
            }
        }
		if(tp == 4) 
		{
			if(url == null || url == '')
				url = window.location.href;
			document.forms[0].moduleNo.value = moduleno;
			document.forms[0].moduleId.value = mid;
			document.forms[0].link.value = url;
			document.forms[0].yourName.value = '';
			document.forms[0].friendName.value = '';
			document.forms[0].friendEmail.value = '';
			document.forms[0].mailmessage.value = '';
			document.forms[0].cap_email.value = '';
		}
		else 
		{
			if(url == null || url == '')
				url = window.location.href;
			if(title == null || title == '')
				title = document.title;
			if(tp == 5)
			{
				if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) 
				{
					var message = encodeURIComponent(title) + " - " + encodeURIComponent(url);
					var whatsapp_url = "whatsapp://send?text=" + message;
					window.location.href = whatsapp_url;
				} 
				else 
				{
					alert("Please use mobile device to share this article.");
				}
			}
			else
			{
				var w = 600;
				var h = 500;
				var LeftPosition=(screen.width)?(screen.width-w)/2:100;
				var TopPosition=(screen.height)?(screen.height-h)/2:100;
				var settings='height='+h+',width='+w+',top='+TopPosition+',left='+LeftPosition+',scrollbars=no,resizable=no';
				var targeturl = ''; 
				if(tp == 1)
					targeturl = 'http://www.facebook.com/sharer/sharer.php?u='+escape(url)+'&title='+escape(title);
				else if(tp == 2)
					targeturl = 'http://twitter.com/intent/tweet?status='+escape(title)+' ' + escape(url);
				else if(tp == 3)
					targeturl = 'https://plus.google.com/share?url='+escape(url);			
				window.open(targeturl, '', settings);
			}
		}
	}
function DrawCaptchaEmail()
{
	if(document.getElementById("txtCaptcha_email"))
	{
		setcaptchasession("3");		
	}
}

function setcaptchasession(tp)
{
    var url = "/sebiweb/ajax/home/captchasession.jsp";
    var httploc = getHTTPObject();
    var getstr = "type="+tp;
    httploc.open("POST", url, true);
    httploc.onreadystatechange = function()
    {
        if (httploc.readyState == 4)
        {
            if(httploc.status == 200)
            {
                var response = httploc.responseText;
                response = trim(response);	
				if(tp == "1")
					document.getElementById("txtCaptcha_reg").value = response;
				if(tp == "2")
					document.getElementById("txtCaptcha").value = response;
				else if(tp == "3")
					document.getElementById("txtCaptcha_email").value = response;
				else if(tp == "4")
					document.getElementById("txtCaptcha_reg").value = response;
				else if(tp == "5")
					document.getElementById("txtCaptcha_common").value = response;
				else if(tp == "6")
					document.getElementById("txtCaptcha_login").value = response;
				else if(tp == "7")
					document.getElementById("txtCaptcha_result").value = response;
            }
        }
    }
    httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    httploc.send(getstr);
}

function removeSpaces(string)
{
    return string.split(' ').join('');
}
function printPage(id)
{
    var LeftPosition = (screen.width)?(screen.width-820)/2:100;
    var TopPosition = (screen.height)?(screen.height-650)/2:100;
    var settings = 'height=650, width=820, top='+TopPosition+', left='+LeftPosition+', scrollbars=yes,resizable=no';
    var content = "";
    if(document.getElementsByClassName("social-share-btn"))
        document.getElementsByClassName("social-share-btn")[0].style.display="none";
    if ($(".m_section content-box clearfix")[0])
        document.getElementsByClassName("m_section content-box clearfix")[0].style.display="none";
    if ($(".m_section bottom_space space")[0])
        document.getElementsByClassName("m_section bottom_space space")[0].style.display="none";

    if(document.getElementById(id))
        content = document.getElementById(id).innerHTML;
    else if ($('section').hasClass('department-slider news_main news-detail-slider'))
    {
        content = document.getElementsByClassName("department-slider news_main news-detail-slider")[0].innerHTML;
    }
    else
    {
        content = document.getElementById("member-wrapper").innerHTML;
    }

    var html = ("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/fonts/fonts.css' type='text/css' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/style.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/contact.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/webslidemenu.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/responsive.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/reset.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/bootstrap.min1.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/components.min1.css' type='text/css' media='all' />");
    html += ("<link rel='stylesheet' href='https://www.sebi.gov.in/css/layout.min.css' type='text/css' media='all' />");
    html += ("<script type='text/javascript' src='https://www.sebi.gov.in/js/front-end.js'></script>");
    html += ("</head><body id='mainContainer' onload='javascript: window.print();'>");
    html += ("<div class='wrapper clearfix' id='main-content'><div id='member-wrapper' style='padding-top: 50px;'>"+content+"</div></div></body></html>");

    var uniqueName = new Date();
    var windowName = 'Print' + uniqueName.getTime();

    var printWin = window.open('about:blank', windowName, settings);
    printWin.document.write(html);
    printWin.document.close();
    printWin.focus();
    if(document.getElementsByClassName("social-share-btn"))
        document.getElementsByClassName("social-share-btn")[0].style.display="";
    if ($(".m_section content-box clearfix")[0])
        document.getElementsByClassName("m_section content-box clearfix")[0].style.display="none";
    if ($(".m_section bottom_space space")[0])
        document.getElementsByClassName("m_section bottom_space space")[0].style.display="none";
}

function setbgbody(tp)
{
	if(tp == 1)
	{
		var x = document.getElementById("mainContainer");
        var y;
        var i;
		if(x.getElementsByTagName("p"))
		{
			y = x.getElementsByTagName("p");		
			for (i = 0; i < y.length; i++) 
			{	
				y[i].style.backgroundColor = "#000000";
				y[i].style.color = "#fff";
			}
		}
		if(x.getElementsByTagName("ul"))
		{
			y = x.getElementsByTagName("ul");		
			for (i = 0; i < y.length; i++) 
			{
				y[i].style.backgroundColor = "#000000";
				y[i].style.color = "#fff";
			}
		}
		if(x.getElementsByTagName("li"))
		{
			y = x.getElementsByTagName("li");
			for (i = 0; i < y.length; i++) 
			{
				y[i].style.backgroundColor = "#000000";
				y[i].style.color = "#fff";
			}
		}
		if(x.getElementsByTagName("span"))
		{
			y = x.getElementsByTagName("span");
			for (i = 0; i < y.length; i++) 
			{
				y[i].style.backgroundColor = "#000000";
				y[i].style.color = "#fff";
			}
		}	
		if(x.getElementsByTagName("h1"))
		{
			var c = document.getElementsByTagName("h1").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h1')[j])
				{
					document.getElementsByTagName('h1')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('h1')[j].style.color = "#fff"; 
				}
			}
		}		
		if(x.getElementsByTagName("h2"))
		{
			var c = document.getElementsByTagName("h2").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h2')[j])
				{
					document.getElementsByTagName('h2')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('h2')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("h3"))
		{
			var c = document.getElementsByTagName("h3").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h3')[j])
				{
					document.getElementsByTagName('h3')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('h3')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("h4"))
		{
			var c = document.getElementsByTagName("h4").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h4')[j])
				{
					document.getElementsByTagName('h4')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('h4')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("h5"))
		{
			var c = document.getElementsByTagName("h5").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h5')[j])
				{
					document.getElementsByTagName('h5')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('h5')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("h6"))
		{
			var c = document.getElementsByTagName("h6").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('h6')[j])
				{
					document.getElementsByTagName('h6')[j].style.backgroundColor = "#000000"; 
					document.getElementsByTagName('h6')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("a"))
		{
			var c = document.getElementsByTagName("a").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('a')[j])
				{
					document.getElementsByTagName('a')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('a')[j].style.color = "#fff"; 
				}
			}
		}
		if(x.getElementsByTagName("td"))
		{
			var c = document.getElementsByTagName("td").length;
			for(var j = 0; j < c; j++)
			{
				if(document.getElementsByTagName('td')[j])
				{
					document.getElementsByTagName('td')[j].style.backgroundColor = "#000000";
					document.getElementsByTagName('td')[j].style.color = "#fff"; 
				}
			}
		}	
	}
	else
	{	
		window.location.href = window.location.href;
	}
}

function speakcaptcha(id) 
{	
	var s = document.getElementById(id).value; 
	var val = ""; 
	for (i = 0; i < s.length; i++) 
	{ 
		if(i == 0) 
		val = s.charAt(i); 
		else 
		val += (" " + s.charAt(i)); 
	} 
	responsiveVoice.speak(val, 'UK English Female'); 
}

function checktopsearch()
{
    if(trim(document.getElementById("search_text").value)=="")
    {
        alert("Please provide text input of what you'd like to search.");
        document.getElementById("search_text").focus();
        return false;
    }
    if(document.getElementById("search_text").value.indexOf("*") != -1)
    {
        alert("Special character * not allowed.");
        document.getElementById("search_text").focus();
        return false;
    }
	if(trim(document.getElementById("search_text").value).length < 2)
	{
        alert("Please enter at least 2 characters to view results.");
        document.getElementById("search_text").focus();
        return false;
	}
    return true;
}

function checktopadvsearch()
{
    if(trim(document.getElementById("search").value)=="")
    {
        alert("Please provide text input of what you'd like to search.");
        document.getElementById("search").focus();
        return false;
    }
    if(document.getElementById("search").value.indexOf("*") != -1)
    {
        alert("Special character * not allowed.");
        document.getElementById("search").focus();
        return false;
    }
    // if(trim(document.getElementById("searchdrop").value)=="")
    // {
    //     alert("Please select section for search.");
    //     document.getElementById("searchdrop").focus();
    //     return false;
    // }

    return true;
}

function searchValue()
{
	if(checktopsearch())
	{
		var sval = document.getElementById("search_text").value;
		document.forms[0].action="https://www.sebi.gov.in/search.html?searchval="+escape(sval);
		document.forms[0].submit();
	}
}

function searchValueAdvance()
{
    if(checktopadvsearch())
    {
//             var sdrop = "Orders";
        var sdrop = document.homeForm.ssid.value;
        
        if(sdrop == 3)
        {
            var sdrop = 'Regulations';
        }
        if(sdrop == 6)
        {
            var sdrop = 'Master-Circulars';
        }
        if(sdrop == 7)
        {
            var sdrop = 'Circulars';
        }
        if(sdrop == 9)
        {
            var sdrop = 'Orders';
        }
        
        var sval = document.homeForm.search.value;
        var sfromdate = document.homeForm.fromDate.value;
        var stodate = document.homeForm.toDate.value;
        document.forms[0].action="https://www.sebi.gov.in/section-search.html?searchval="+escape(sval)+"&searchcontext="+escape(sdrop)+"&searchfromdate="+escape(sfromdate)+"&searchtodate="+escape(stodate);
        document.forms[0].submit();
    }
}

function autofillsearch(divid, tp, e)
{
	var val = "";
	if(tp == 1)
		val = document.forms[0].searchtext.value;
	else
		val = document.getElementById("search_text").value;
	document.getElementById(divid).style.display = "none";
	if(val != '' && val.length > 2)
	{
		var key=e.keyCode || e.which;
		if (key==13)
		{
			e.preventDefault();
			if(tp == 1)
		        getresult('s', '-1', '', 0);
			else
				searchValue();
		}
		else
		{
			var url = "/sebiweb/ajax/search/list.jsp";
			document.getElementById(divid).style.display="";
			var httpinst = getHTTPObject();
			var getstr = "val="+val;
			getstr += "&type="+tp;
			httpinst.open("POST", url, true);
			httpinst.onreadystatechange = function()
			{
				if (httpinst.readyState == 4)
				{
					if(httpinst.status == 200)
					{
						var response = trim(httpinst.responseText);
						if(response != "")
						{
							document.getElementById(divid).innerHTML = '';
							document.getElementById(divid).innerHTML = response;
						}
						else
							document.getElementById(divid).style.display = "none";
					}
				}
			};
			httpinst.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
			httpinst.send(getstr);
		}
	}
}

function setSearchName(name, tp)
{
	if(tp == 1)
	{
		document.forms[0].searchtext.value = name;
		document.forms[0].searchtext.focus();
		document.getElementById("sdiv").style.display="none";
	}
	else
	{
		document.getElementById("search_text").value = name;
		document.getElementById("search_text").focus();
		document.getElementById("sdivtop").style.display="none";
	}
}

function setSearchNameKey(e, name, tp)
{
	var key=e.keyCode || e.which;
    if (key==13)
    {
		if(tp == 1)
		{
			document.forms[0].searchtext.value = name;
			document.forms[0].searchtext.focus();
			document.getElementById("sdiv").style.display="none";
		}
		else
		{
			document.getElementById("search_text").value = name;
			document.getElementById("search_text").focus();
			document.getElementById("sdivtop").style.display="none";
		}
	}
}

/*function checkFeedbackForm()
{
    if(trim(document.forms[0].nameFeedback.value) == "")
    {
        alert("Please enter your name.");
        document.forms[0].nameFeedback.focus();
        return false;
    }
    if (document.forms[0].nameFeedback.value != "")
    {
        if(!alpha(document.forms[0].nameFeedback))
        {
            return false;
        }
    }
    if(trim(document.forms[0].mobileFeedback.value) == "")
    {
        alert("Please enter your mobile no.");
        document.forms[0].mobileFeedback.focus();
        return false;
    }
    if(checkContact(document.forms[0].mobileFeedback.value) == false)
    {
        alert("Please enter valid mobile no.");
        document.forms[0].mobileFeedback.focus();
        return false;
    }
    if(trim(document.forms[0].emailFeedback.value) == "")
    {
        alert("Please enter your email id.");
        document.forms[0].emailFeedback.focus();
        return false;
    }
    if(!checkEmailAddress(document.forms[0].emailFeedback))
    {
        return false;
    }  
    if(document.forms[0].usertp.value == "")
    {
        alert("Please select about you are.");
        document.forms[0].usertp.focus();
        return false;
    }
    if(document.forms[0].amc[2].checked)
    {
        if(trim(document.forms[0].agreetext.value) == "")
        {
            alert("Please enter information which you are looking for.");
            document.forms[0].agreetext.focus();
            return false;
        }
    }
    if(document.forms[0].Field7[0].checked == false && document.forms[0].Field7[1].checked == false && document.forms[0].Field7[2].checked == false)
    {
        alert("Please choose Professional from overall impression of the site.");
        return false;
    }
    if(document.forms[0].Field8[0].checked == false && document.forms[0].Field8[1].checked == false && document.forms[0].Field8[2].checked == false)
    {
        alert("Please choose Informative from overall impression of the site.");
        return false;
    }
    if(document.forms[0].Field9[0].checked == false && document.forms[0].Field9[1].checked == false && document.forms[0].Field9[2].checked == false)
    {
        alert("Please choose Visually Pleasing from overall impression of the site.");
        return false;
    }
    if(removeSpaces(document.forms[0].capFeedback.value) == "")
    {
        alert("Please enter captcha.");
        document.forms[0].capFeedback.focus();
        return false;
    }
    if(removeSpaces(document.getElementById('txtCaptcha_feedback').value) != removeSpaces(document.forms[0].capFeedback.value))
    {
        alert("Captcha does not match.");
        DrawCaptchaFeedback();
        document.forms[0].capFeedback.value = "";
        document.forms[0].capFeedback.focus();
        return false;
    }
    return true;
}

function submitFeedback()
{
    if(checkFeedbackForm())
    {
        var amc = "Yes, all of it",  amcease = "Very Easy", Field7 = "Exceeds Expectations", Field8 = "Exceeds Expectations", Field9 = "Exceeds Expectations";
        if(document.forms[0].amc[0].checked)
            amc = "Yes, all of it";
        else if(document.forms[0].amc[1].checked)
            amc = "Yes, some of it";
        else if(document.forms[0].amc[2].checked)
            amc = "No, none of it";

        if(document.forms[0].amcease[0].checked)
            amcease = "Very Easy";
        else if(document.forms[0].amcease[1].checked)
            amcease = "Easy";
        else if(document.forms[0].amcease[2].checked)
            amcease = "Average";
        else if(document.forms[0].amcease[3].checked)
            amcease = "Difficult";
        else if(document.forms[0].amcease[4].checked)
            amcease = "Very Difficult";

        if(document.forms[0].Field7[0].checked)
            Field7 = "Exceeds Expectations";
        else if(document.forms[0].Field7[1].checked)
            Field7 = "Meets Expectations";
        else if(document.forms[0].Field7[2].checked)
            Field7 = "Below Expectations";

        if(document.forms[0].Field8[0].checked)
            Field8 = "Exceeds Expectations";
        else if(document.forms[0].Field8[1].checked)
            Field8 = "Meets Expectations";
        else if(document.forms[0].Field8[2].checked)
            Field8 = "Below Expectations";

        if(document.forms[0].Field9[0].checked)
            Field9 = "Exceeds Expectations";
        else if(document.forms[0].Field9[1].checked)
            Field9 = "Meets Expectations";
        else if(document.forms[0].Field9[2].checked)
            Field9 = "Below Expectations";
    
        var url = "/sebiweb/ajax/other/feedback.jsp";
        var httploc = getHTTPObject();
        
        var getstr = "name=" + escape(document.forms[0].nameFeedback.value);
        getstr += "&mobile="+escape(document.forms[0].mobileFeedback.value);
        getstr += "&email="+escape(document.forms[0].emailFeedback.value);
        getstr += "&usertp="+document.forms[0].usertp.value;
        getstr += "&desgntext="+escape(document.forms[0].desgntext.value);
        getstr += "&amc="+(amc);
        getstr += "&agreetext="+escape(document.forms[0].agreetext.value);
        getstr += "&amcease="+(amcease);
        getstr += "&Field7="+(Field7);
        getstr += "&Field8="+(Field8);
        getstr += "&Field9="+(Field9);
        getstr += "&ovrfeed="+escape(document.forms[0].ovrfeed.value);
        
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    var val = response;
                    if (trim(val) == 'S1')
                    {
                        alert("Thank you for your valuable suggestion! We have received your feedback.");
                    }
                    else if (trim(val) == 'S2')
                    {
                        alert("Data not saved, please contact to administrator.");
                    }
                    resetFeedbackForm();
                    document.getElementById("submit_div_feedback").innerHTML = "<a class='submit submit_reset' href='javascript: submitFeedback();'>Submit</a><a class='reset submit_reset' href='javascript: resetFeedbackForm();'>Reset</a>";
                    $('#feedbackModalClose').click();
                }
            }
        }; 
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.setRequestHeader("Content-length", getstr.length);
        httploc.setRequestHeader("Connection", "close");
        httploc.send(getstr);
        document.getElementById('submit_div_feedback').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading_submit.gif' align='absmiddle'/>Please wait. Loading...</div>";
    }
}

function resetFeedbackForm()
{
    document.forms[0].nameFeedback.value = "";
	document.forms[0].mobileFeedback.value = "";
	document.forms[0].emailFeedback.value = "";
	document.forms[0].usertp.value="";
	document.forms[0].desgntext.value="";
	document.forms[0].amc[0].checked = true;
	document.forms[0].agreetext.value="";
	document.forms[0].amcease[0].checked = true;
	document.forms[0].Field7[0].checked = false;
	document.forms[0].Field7[1].checked = false;
	document.forms[0].Field7[2].checked = false;
	document.forms[0].Field8[0].checked = false;
	document.forms[0].Field8[1].checked = false;
	document.forms[0].Field8[2].checked = false;
	document.forms[0].Field9[0].checked = false;
	document.forms[0].Field9[1].checked = false;
	document.forms[0].Field9[2].checked = false;
	document.forms[0].ovrfeed.value = "";
	document.forms[0].capFeedback.value = "";
    DrawCaptchaFeedback();
}*/

function specifyShow()
{
	if(escape(document.forms[0].usertp.value) == "Other")
		document.getElementById('desgntext').style.display="";
	else
		document.getElementById('desgntext').style.display="none";
}

function DrawCaptchaFeedback()
{
	if(document.getElementById("txtCaptcha_feedback"))
	{
		var a = Math.ceil(Math.random() * 10)+ '';
		var b = Math.ceil(Math.random() * 10)+ '';
		var c = Math.ceil(Math.random() * 10)+ '';
		var d = Math.ceil(Math.random() * 10)+ '';
		var e = Math.ceil(Math.random() * 10)+ '';
		var f = Math.ceil(Math.random() * 10)+ '';
		var g = Math.ceil(Math.random() * 10)+ '';
		var code = a + ' ' + b + ' ' + ' ' + c + ' ' + d + ' ' + e + ' '+ f;
		document.getElementById("txtCaptcha_feedback").value = code;
	}
}
function checkContact(s)
{            
    for (i = 0; i < s.length; i++)
    {
        var c = s.charAt(i);
        if(!((c >= "0") && (c <= "9") || (c == " ") || (c == "+") || (c == "-")))
            return false;
    }
    if(!(s.length >= 10 && s.length <= 12))
    {
     return false;
    }
    return true;
}

function checkFeedbackForm()
{
    if(eval(document.forms[0].subject_1.value) <= 0)
    {
        alert("Please select relating to.");
        document.forms[0].subject_1.focus();
        return false;
    }
    if(eval(document.forms[0].subject_1.value) <= 5)
    {
        alert("You have selected the wrong subject.");
        document.forms[0].subject_1.focus();
        return false;
    }
    if(document.forms[0].name_1.value == "")
    {
        alert("Please enter your name.");
        document.forms[0].name_1.focus();
        return false;
    }
    if(document.forms[0].email_1.value == "")
    {
        alert("Please enter your email id.");
        document.forms[0].email_1.focus();
        return false;
    }
    if(!checkEmailAddress(document.forms[0].email_1))
    {
        return false;
    }
    if(trim(document.forms[0].query_1.value) == "")
    {
        alert("Please enter query / suggestion.");
        document.forms[0].query_1.focus();
        return false;
    }
    if((document.forms[0].query_1.value.length) > 1000)
    {
        alert("Please enter only 1000 characters in query.");
        document.forms[0].query_1.value = document.forms[0].query_1.value.substring(0, 1000);
        document.forms[0].query_1.focus();
        return false;
    }
	if(removeSpaces(document.forms[0].capFeedback.value) == "")
    {
        alert("Please enter captcha.");
        document.forms[0].capFeedback.focus();
        return false;
    }
    if(removeSpaces(document.getElementById('txtCaptcha_feedback').value) != removeSpaces(document.forms[0].capFeedback.value))
    {
        alert("Captcha does not match.");
        DrawCaptchaFeedback();
        document.forms[0].capFeedback.value = "";
        document.forms[0].capFeedback.focus();
        return false;
    }
    return true;
}

function submitFeedback()
{
    if(checkFeedbackForm())
    {
        var url = "/sebiweb/ajax/other/contactus.jsp";
        var httploc = getHTTPObject();
        var getstr = "name=" + escape(document.forms[0].name_1.value);
        getstr += "&email="+escape(document.forms[0].email_1.value);
        getstr += "&subject="+escape(document.forms[0].subject_1.value);
        getstr += "&query="+escape(document.forms[0].query_1.value);
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    var val = response;
                    if (trim(val) == 'S1')
                    {
                        alert("We have received your query. We will get back to you shortly.");
                    }
                    else if (trim(val) == 'S2')
                    {
                        alert("Data not saved, contact to administrator.");
                    }
					resetQuery();
					document.getElementById("submit_div_feedback").innerHTML = "<a class='submit submit_reset' href='javascript: submitFeedback();'>Submit</a><a class='reset submit_reset' href='javascript: resetQuery();'>Reset</a>";
					$('#feedbackModalClose').click();
                }
            }
        };
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.send(getstr);
        document.getElementById('submit_div_feedback').innerHTML = "<img src='https://www.sebi.gov.in/images/slider/loading.gif' align='absmiddle'/>Please wait. Loading...";
    }
}
function resetQuery()
{
	document.forms[0].subject_1.value = "-1";
	document.forms[0].name_1.value = "";
	document.forms[0].email_1.value = "";
	document.forms[0].query_1.value = "";
	DrawCaptchaFeedback();
}

function DrawCaptchaLogin()
{
	if(document.getElementById("txtCaptcha_login"))
	{
		setcaptchasession("6");	
	}
}
