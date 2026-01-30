/*function expand_collapse(id)
{
    var e = document.getElementById(id);
    var f = document.getElementById(id+"_arrows");
    if(e.style.display == 'none'){
        e.style.display = 'block';
        f.innerHTML = '&#9650';
    }
    else {
        e.style.display = 'none';
        f.innerHTML = '&#9660';
    }
}*/

$(function()
{
    $('.input-group.date').datepicker({

        todayHighlight: true,
        autoclose: true,
        orientation: 'bottom auto'
    });
});

function showSectionEntry(sid, ssid, smid)
{
    document.homeForm.action="/sebiweb/home/HomeAction.do?doListingAll=yes&sid="+sid+"&ssid="+ssid+"&smid="+smid;
    document.homeForm.submit();
}

function checkYear()
{
    if(eval(document.homeForm.fromYear.value) >=  eval(document.homeForm.toYear.value))
    {
        alert("From Year cannot be greater than or equal to To Year");
        return false;
    }
    if(document.homeForm.fromYear.value != "" && document.homeForm.toYear.value == "")
    {
        alert("Please select to year.");
        return false;
    }
    if(document.homeForm.toYear.value != "" && document.homeForm.fromYear.value == "")
    {
        alert("Please select from year.");
        return false;
    }
    return true;
}

function searchFormNewsList(v, v1)
{
    var goinside = false;
    if(document.homeForm.fromDate)
    {
        if(checkSearch(document.homeForm.fromDate, document.homeForm.toDate))
            goinside = true;
    }
    else
    {
        if(checkYear())
        {
            goinside = true;
        }
    }
    if(goinside == true)
    {
        var ssText = $("#ssid option:selected").html();        
        var smText = "";
        if(eval(document.homeForm.ssid.value) > 0)
            document.title = "SEBI | "+ssText;   
        else
            document.title = "SEBI | "+(document.homeForm.sectName.value);
        $('li').removeClass('active_text');
        var sid = escape(document.homeForm.sid.value);
        var ssid = escape(document.homeForm.ssid.value);
        var ssidhidden = escape(document.homeForm.ssidhidden.value);
        if(document.getElementById("subSect_"+ssid))
            document.getElementById("subSect_"+ssid).className = "active_text";
        var smid = 0;
        if(document.homeForm.smid)
        {
            smid = escape(document.homeForm.smid.value);
            smText = $("#smid option:selected").html();
        }
        var fromDate = "",toDate = "",fromYear = "",toYear = "";
        if(document.homeForm.fromDate)
            fromDate = escape(document.homeForm.fromDate.value);
        if(document.homeForm.toDate)
            toDate = escape(document.homeForm.toDate.value);
        if(document.homeForm.fromYear)
            fromYear = escape(document.homeForm.fromYear.value);
        if(document.homeForm.toYear)
            toYear = escape(document.homeForm.toYear.value);
        var url = "/sebiweb/ajax/home/getnewslistinfo.jsp";
        var httploc = getHTTPObject();
        var getstr = "";
        var next_value = 1;
        var intmid = -1;
        if(document.homeForm.intmid)
            intmid = escape(document.homeForm.intmid.value);
        if(document.homeForm.nextValue.value)
            next_value = escape(document.homeForm.nextValue.value);
        var search_value = escape(document.homeForm.search.value);
        var deptId = "";
    if(document.homeForm.deptId)
            deptId = escape(document.homeForm.deptId.value);
        getstr += "nextValue="+next_value;
        getstr += "&next="+v;
        getstr += "&search="+search_value;
        getstr += "&fromDate="+fromDate;
        getstr += "&toDate="+toDate;
        getstr += "&fromYear="+fromYear;
        getstr += "&toYear="+toYear;
        getstr += "&deptId="+deptId;
        getstr += "&sid="+sid;
        getstr += "&ssid="+ssid;
        getstr += "&smid="+smid;
        getstr += "&ssidhidden="+ssidhidden;
        getstr += "&intmid="+intmid;
        getstr += "&sText="+document.homeForm.sectName.value;
        getstr += "&ssText="+ssText;
        getstr += "&smText="+smText;
        getstr += "&doDirect="+v1;
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    response = trim(response);
                    var arr = response.split("#@#");
                    var div1 = arr[0];
                    var div2 = arr[1];
                    document.getElementById('ajax_cat').innerHTML = '';
                    document.getElementById('ajax_cat').innerHTML = div1;
                    document.getElementById('brdcrm').innerHTML = '';
                    document.getElementById('brdcrm').innerHTML = div2;
                    // $('#mainContainer').addClass('tab_index');
                    // var SomeFruitsList=$("body.tab_index a, input, button, h1, h2, h3, h4, h6, strong, select, textarea, iframe, th, td");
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
        document.getElementById('ajax_cat').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading.gif' align='absmiddle'/>Please wait. Loading...</div>";
    }
}

function searchArchiveCircularList(v, v1)
{
    var goinside = false;
    if(document.homeForm.fromDate)
    {
        if(checkSearch(document.homeForm.fromDate, document.homeForm.toDate))
            goinside = true;
    }
    else
    {
        if(checkYear())
        {
            goinside = true;
        }
    }
    if(goinside == true)
    {
        var ssText = $("#ssid option:selected").html();        
        var smText = "";
		if(eval(document.homeForm.ssid.value) > 0)
			document.title = "SEBI | "+ssText;   
		else
			document.title = "SEBI | "+(document.homeForm.sectName.value);
        $('li').removeClass('active_text');
        var sid = escape(document.homeForm.sid.value);
        var ssid = escape(document.homeForm.ssid.value);
        var ssidhidden = escape(document.homeForm.ssidhidden.value);
        if(document.getElementById("subSect_"+ssid))
            document.getElementById("subSect_"+ssid).className = "active_text";
		var smid = 0;
		if(document.homeForm.smid)
		{
			smid = escape(document.homeForm.smid.value);
			smText = $("#smid option:selected").html();
		}
        var fromDate = "",toDate = "",fromYear = "",toYear = "";
        if(document.homeForm.fromDate)
            fromDate = escape(document.homeForm.fromDate.value);
        if(document.homeForm.toDate)
            toDate = escape(document.homeForm.toDate.value);
        if(document.homeForm.fromYear)
            fromYear = escape(document.homeForm.fromYear.value);
        if(document.homeForm.toYear)
            toYear = escape(document.homeForm.toYear.value);
        var url = "/sebiweb/ajax/home/getArchiveCircularlistinfo.jsp";
        var httploc = getHTTPObject();
        var getstr = "";
		var next_value = 1;
		var intmid = -1;
		if(document.homeForm.intmid)
	        intmid = escape(document.homeForm.intmid.value);
		if(document.homeForm.nextValue.value)
	        next_value = escape(document.homeForm.nextValue.value);
        var search_value = escape(document.homeForm.search.value);
        var deptId = "";
	if(document.homeForm.deptId)
			deptId = escape(document.homeForm.deptId.value);
        getstr += "nextValue="+next_value;
        getstr += "&next="+v;
        getstr += "&search="+search_value;
        getstr += "&fromDate="+fromDate;
        getstr += "&toDate="+toDate;
        getstr += "&fromYear="+fromYear;
        getstr += "&toYear="+toYear;
        getstr += "&deptId="+deptId;
        getstr += "&sid="+sid;
        getstr += "&ssid="+ssid;
        getstr += "&smid="+smid;
        getstr += "&ssidhidden="+ssidhidden;
        getstr += "&intmid="+intmid;
        getstr += "&sText="+document.homeForm.sectName.value;
        getstr += "&ssText="+ssText;
        getstr += "&smText="+smText;
        getstr += "&doDirect="+v1;
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    response = trim(response);
                    var arr = response.split("#@#");
                    var div1 = arr[0];
                    var div2 = arr[1];
                    document.getElementById('ajax_cat').innerHTML = '';
                    document.getElementById('ajax_cat').innerHTML = div1;
					document.getElementById('brdcrm').innerHTML = '';
                    document.getElementById('brdcrm').innerHTML = div2;
					$('#mainContainer').addClass('tab_index');
					var SomeFruitsList=$("body.tab_index a, input, button, h1, h2, h3, h4, h6, strong, select, textarea, iframe, th, td");
					var tabindex = 0;
					SomeFruitsList.each(function() {
					// add tab index number to each list items
					tabindex++;
					$(this).attr("tabindex",tabindex);
					$(this).append(''+'')
					})
                }
            }
        };
        httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        httploc.send(getstr);
        document.getElementById('ajax_cat').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading.gif' align='absmiddle'/>Please wait. Loading...</div>";
    }
}

function resetFormNewsList()
{
    document.homeForm.reset();
}

function infoOnLoad()
{
    var cText = $("#cid option:selected").html();
    var cid = escape(document.homeForm.cid.value);
    if(document.getElementById("infoname") && eval(cid) > 0)
            document.getElementById("infoname").innerHTML = " : "+cText;
    if(document.getElementById("infobrdname") && eval(cid) > 0)
        document.getElementById("infobrdname").innerHTML = " : "+cText;
}

function searchFormNewsListAll(v, v1)
{
    if(checkSearch(document.homeForm.fromDate, document.homeForm.toDate))
    {
        var sid = escape(document.homeForm.sid.value);
        var sText = $("#sid option:selected").html();
        var ssText = $("#ssid option:selected").html();
        var smText = "";
        var cText = $("#cid option:selected").html();
        if(eval(sid) > 0)
            document.title = "SEBI | "+sText;
        else
            document.title = "SEBI | News Listing";
        $('li').removeClass('active_text');
        if(document.getElementById("sect_"+sid))
            document.getElementById("sect_"+sid).className = "active_text";
        var ssid = "-1";
        if(document.homeForm.ssid)
            ssid = escape(document.homeForm.ssid.value);
        var smid = 0;
        if(document.homeForm.smid)
        {
            smid = escape(document.homeForm.smid.value);
            smText = $("#smid option:selected").html();
        }
        var cid = escape(document.homeForm.cid.value);
        var fromDate = escape(document.homeForm.fromDate.value);
        var toDate = escape(document.homeForm.toDate.value);
        var url = "/sebiweb/ajax/home/getnewslistallinfo.jsp";
        var httploc = getHTTPObject();
        var getstr = "";
        var next_value = 1;
        if(document.homeForm.nextValue.value)
            next_value = escape(document.homeForm.nextValue.value);
        var search_value = escape(document.homeForm.search.value);
        var deptId = escape(document.homeForm.deptId.value);
        getstr += "nextValue="+next_value;
        getstr += "&next="+v;
        getstr += "&search="+search_value;
        getstr += "&fromDate="+fromDate;
        getstr += "&toDate="+toDate;
        getstr += "&deptId="+deptId;
        getstr += "&sid="+sid;
        getstr += "&ssid="+ssid;
        getstr += "&smid="+smid;
        getstr += "&cid="+cid;
        getstr += "&sText="+sText;
        getstr += "&ssText="+ssText;
        getstr += "&smText="+smText;
        getstr += "&cText="+cText;
        getstr += "&doDirect="+v1;
        if(document.getElementById("infoname") && eval(cid) > 0)
            document.getElementById("infoname").innerHTML = " : "+cText;
        else
            document.getElementById("infoname").innerHTML = "";
        httploc.open("POST", url, true);
        httploc.onreadystatechange = function()
        {
            if (httploc.readyState == 4)
            {
                if(httploc.status == 200)
                {
                    var response = httploc.responseText;
                    response = trim(response);
                    var arr = response.split("#@#");
                    var div1 = arr[0];
                    var div2 = arr[1];
                    document.getElementById('ajax_cat').innerHTML = '';
                    document.getElementById('ajax_cat').innerHTML = div1;
                    document.getElementById('brdcrm').innerHTML = '';
                    document.getElementById('brdcrm').innerHTML = div2;
                    
                    // $('#mainContainer').addClass('tab_index');
                    // var SomeFruitsList=$("body.tab_index a, input, button, h1, h2, h3, h4, h6, strong, select, textarea, iframe, th, td");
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
        document.getElementById('ajax_cat').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading.gif' align='absmiddle'/>Please wait. Loading...</div>";
    }
}

function fillSubSection()
{
    document.getElementById('sm_div1').style.display = "none;"
    document.getElementById('sm_div2').style.display = "none;"
    var url = "/sebiweb/ajax/home/fillnewslistdd.jsp";
    var httploc = getHTTPObject();
    var sid = escape(document.homeForm.sid.value);
    var getstr = "sid="+sid;
    getstr += "&fillSubSection=yes";
    httploc.open("POST", url, true);
    httploc.onreadystatechange = function()
    {
        if (httploc.readyState == 4)
        {
            if(httploc.status == 200)
            {
                var response = httploc.responseText;
                if(trim(response) != "")
                    document.getElementById('ss_div').style.display = '';
                else
                    document.getElementById('ss_div').style.display = 'none';
                document.getElementById('ss_div').innerHTML = '';
                document.getElementById('ss_div').innerHTML = response;
                document.getElementById('sm_div1').style.display = 'none';
                document.getElementById('sm_div2').style.display = 'none';
            }
        }
    };
    httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    httploc.send(getstr);
}

function fillSubSectionMenu()
{
    var url = "/sebiweb/ajax/home/fillnewslistdd.jsp";
    var httploc = getHTTPObject();
    var sid = document.homeForm.sid.value;
    var ssid = document.homeForm.ssid.value;
    var smid = 0;
    if(document.homeForm.smid)
        smid = document.homeForm.smid.value;
    var getstr = "sid="+sid;
    getstr += "&ssid="+ssid;
    getstr += "&smid="+smid;
    getstr += "&fillSubSectionMenu=yes";
    httploc.open("POST", url, true);
    httploc.onreadystatechange = function()
    {
        if (httploc.readyState == 4)
        {
            if(httploc.status == 200)
            {
                var response = httploc.responseText;
                if(document.getElementById('sm_div'))
                {
                    document.getElementById('sm_div').innerHTML = '';
                    document.getElementById('sm_div').innerHTML = response;
                }
                else
                {
                    document.getElementById('sm_div1').style.display = '';
                    document.getElementById('sm_div2').style.display = '';
                    document.getElementById('sm_div1').innerHTML = '';
                    document.getElementById('sm_div2').innerHTML = response;
                }
            }
        }
    };
    httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    httploc.send(getstr);
    fillDept(ssid);
}

function fillDept(ssid)
{
    var url = "/sebiweb/ajax/home/fillnewslistdd.jsp";
    var httploc = getHTTPObject();
    var getstr = "ssid="+eval(ssid);
    getstr += "&fillDept=yes";
    httploc.open("POST", url, true);
    httploc.onreadystatechange = function()
    {
        if (httploc.readyState == 4)
        {
            if(httploc.status == 200)
            {
                var response = httploc.responseText;
                if(trim(response) != "")
                {
                    document.getElementById('dept_div').style.display = '';
                    document.getElementById('dept_div').innerHTML = '';
                    document.getElementById('dept_div').innerHTML = response;
                }
                else
                {
                    document.getElementById('dept_div').style.display = 'none';
                }
            }
        }
    };
    httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    httploc.send(getstr);
}

function setMenuClass()
{
    $('li').removeClass('active_text');
    var ssid = escape(document.forms[0].ssid.value);
    document.getElementById("subSect_"+ssid).className = "active_text";
}
function getRelatedArt(id)
{
    var url = "/sebiweb/ajax/home/getrelatedart.jsp";
    var httploc = getHTTPObject();
    var entryId = escape(document.forms[0].entryId.value);
    var keywordIds = escape(document.forms[0].keywordIds.value);
    var currpage = -1;
    var getstr = "entryId="+entryId;
    var licount = "";
    if(document.forms[0].currpageMore && eval(id) == 1)
    {
        currpage = document.forms[0].currpageMore.value;
        licount = eval(currpage) * 5 - 4;
    }
    else if(document.forms[0].currpageLess && eval(id) == 2)
    {
        currpage = document.forms[0].currpageLess.value;
        licount = eval(currpage) * 5 - 4;
    }
    getstr += "&currpage="+currpage;
    getstr += "&keywordIds="+keywordIds;
    httploc.open("POST", url, true);
    httploc.onreadystatechange = function()
    {
        if (httploc.readyState == 4)
        {
            if(httploc.status == 200)
            {
                var response = httploc.responseText;
                document.getElementById('relatedArt_div').innerHTML = '';
                document.getElementById('relatedArt_div').innerHTML = response;
                if(document.getElementById("lir"+eval(licount)))
                {
                    window.location.href = "#lir"+eval(licount);
                }
            }
        }
    };
    httploc.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    httploc.send(getstr);
    document.getElementById('relatedArt_div').innerHTML = "<div><img src='https://www.sebi.gov.in/images/slider/loading.gif' align='absmiddle'/>Please wait. Loading...</div>";
    $('li').removeClass('active_text');
    var ssid = escape(document.forms[0].ssid.value);
    document.getElementById("subSect_"+ssid).className = "active_text";
}
function showLegal(smid)
{
    var sid = document.homeForm.sid.value;
    var ssid = document.homeForm.ssid.value;
    document.homeForm.action = "/sebiweb/home/HomeAction.do?doListingLegal=yes&sid="+sid+"&ssid="+ssid+"&smid="+smid;
    document.homeForm.submit();
}
function showHistory()
{
    var sid = document.homeForm.sid.value;
    var ssid = document.homeForm.ssid.value;
    document.homeForm.action = "/sebiweb/home/HomeAction.do?doListingLegal=yes&sid="+sid+"&ssid="+ssid+"&smid=0";
    document.homeForm.submit();
}
function showCircularArchive()
{
    var sid = document.homeForm.sid.value;
    var ssid = document.homeForm.ssid.value;
    document.homeForm.action = "/sebiweb/home/HomeAction.do?doListingCirArchive=yes&sid="+sid+"&ssid=7&smid=0";
    document.homeForm.submit();
}

function showTradingArchive()
{
    var sid = document.homeForm.sid.value;
    var ssid = document.homeForm.ssid.value;
    document.homeForm.action = "/sebiweb/home/HomeAction.do?doListingTradingArchive=yes&sid="+sid+"&ssid=11&smid=0";
    document.homeForm.submit();
}

function showhide(id)
{
    var v1 = document.getElementById("nav-mobile");
    var v2 = document.getElementById("nav-main");
    var odditems1 = v1.getElementsByTagName("li");
    var odditems2 = v2.getElementsByTagName("li");
    $('li').removeClass('news_active has-sub');
    for (var i=0; i<odditems1.length; i++)
    {
        if(odditems1[i].getAttribute("id") == 'li'+id)
            odditems1[i].className = 'news_active has-sub';
        else
            odditems1[i].className = '';
    }
    for (i=0; i<odditems2.length; i++)
    {
        if(odditems2[i].getAttribute("id") == 'li'+id)
            odditems2[i].className = 'news_active has-sub';
        else
            odditems2[i].className = '';
    }
    if ($(".news_active ul").hasClass("expanded")) {
        $(".news_active ul.expanded").removeClass("expanded").slideUp(250);
        $(this).removeClass("open");
        }
    else {
        $(".news_active ul").addClass("expanded").slideDown(250);
        $(this).addClass("open");
    }
}

function searchFormNewsListAll_OnEnter(e)
{
    var key=e.keyCode || e.which;
    if (key==13)
    {
        searchFormNewsListAll('s','-1');
    }
}
function searchFormNewsList_OnEnter(e)
{
    var key=e.keyCode || e.which;
    if (key==13)
    {
        searchFormNewsList('s','-1');
    }
}

function setSideMenuListing ()
{
    var id = "subSect_"+document.forms[0].ssidhidden.value;
    var el = document.getElementById(id).getElementsByTagName("ul");
    if(el && el.length > 0)
    {
        el[0].className="colapse in";
        el[0].setAttribute("aria-expanded", "true");    
    }
    if(document.getElementById("subSectMenu_"+document.forms[0].smidhidden.value))
    {       
        document.getElementById("subSectMenu_"+document.forms[0].smidhidden.value).className = "sub_active";
    }
}