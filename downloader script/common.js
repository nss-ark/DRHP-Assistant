 function compareDateTime(v1, v2)
{
    var to1 = new Array;
    to1 = v1.split(" ");
    var value1 = to1[0];
    var time1 = to1[1]+":00";

    var to2 = new Array;
    to2 = v2.split(" ");
    var value2 = to2[0];
    var time2 = to2[1]+":00";
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);
        var firstIndexTime1 = time1.indexOf (":");
        var lastIndexTime1 = time1.lastIndexOf (":");
        hour1 = time1.substring (0, firstIndexTime1);
        minute1 = time1.substring (firstIndexTime1+1, lastIndexTime1);
        second1 = time1.substring (lastIndexTime1+1, time1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var firstIndexTime2 = time2.indexOf (":");
        var lastIndexTime2 = time2.lastIndexOf (":");
        hour2 = time2.substring (0, firstIndexTime2);
        minute2 = time2.substring (firstIndexTime2+1, lastIndexTime2);
        second2 = time2.substring (lastIndexTime2+1, time2.length);

        var startdate = new Date(year1-0,month1-1,day1-0,hour1-0,minute1-0,0,0);
        var enddate = new Date(year2-0,month2-1,day2-0, hour2-0, minute2-0,0,0);
        if (startdate < enddate)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    return true;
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

function NewWindow(mypage,myname,w,h,scroll,pos)
{
    if(pos=="center")
    {
        LeftPosition=(screen.width)?(screen.width-w)/2:100;
        TopPosition=(screen.height)?(screen.height-h)/2:100;}
        settings='height='+h+',width='+w+',top='+TopPosition+',left='+LeftPosition+',scrollbars='+scroll+',resizable=no';
        win=window.open(mypage,myname,settings);
        if(win.focus){win.focus();
    }
}

function disablePaste(id)
{
	var input = document.getElementById(id);
    if (input)
		input.onpaste = function(){return false;};
}

function disableCopy(id)
{
	var input = document.getElementById(id);
    if (input)
		input.oncopy = function(){return false;};
}

function DisableRightClick(event)
{
    if (event.button==2)
    {
        alert("No Right Click Allowed.");
    }
}

function isDate(date)
{
    var matches = /^(\d{2})[-\/](\d{2})[-\/](\d{4})$/.exec(date);
    if (matches == null)
    {
        alert("Please check date format, it should be DD-MM-YYYY.");
        return false;
    }
    var d = matches[1];
    var m = matches[2] - 1;
    var y = matches[3];
    var composedDate = new Date(y, m, d);
    if(composedDate.getDate() == d && composedDate.getMonth() == m && composedDate.getFullYear() == y)
    {
        return true;
    }
    else
    {
        alert("Please enter valid date.");
        return false;
    }
}

function checkComma(fieldValue)
{
    var count = 0;
    for(i=0;i<fieldValue.length;i++)
    {
        if(fieldValue.charAt(i)==",")
            count++;
    }
    if(count>=1)
    {
        return true;
    }
	return false;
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

function trim(stringToTrim) 
{
    return stringToTrim.replace(/^\s+|\s+$/g,"");
}

function checkContactCode(s)
{
    for (i = 0; i < s.length; i++)
    {
        var c = s.charAt(i);
        if(!((c >= "0") && (c <= "9") || (c == "+") ))
            return false;
    }
    return true;
}
function comparisionTest(value1, value2)
{
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var startdate = new Date(year1-0,month1-1,day1-0);
        var enddate = new Date(year2-0,month2-1,day2-0);

        if (startdate < enddate)
        {
            return true;
        }
        else
        {
            alert('Please select DOB as less than current date.');
            return false;
        }
    }
    return true;
}

function comparision(value1, value2)
{
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var startdate = new Date(year1-0,month1-1,day1-0);
        var enddate = new Date(year2-0,month2-1,day2-0);

        if (startdate <= enddate)
        {
            return true;
        }
        else
        {
            alert('Start date should be less than or equal to end date.');
            return false;
        }
    }
    return true;
}

function isSingleDot(varNo)
{
    var i;
    var dots=0;
    for(i=0;i<varNo.length;i++)
    {
        if(varNo.charAt(i)=="."){
            dots++;
        }
        if(dots>1)
            return false;
    }
   return true;
}

function allowPositiveNumber(e)
{
    var charCode = (e.which) ? e.which : event.keyCode

    if (charCode > 31 && (charCode < 46 || charCode > 57 ) || charCode == 47)
    {
        return false;
    }
    return true;
}

function allowPositiveNumber1(e)
{
    var charCode = (e.which) ? e.which : event.keyCode
    if (charCode > 31 && (charCode <= 46 || charCode > 57 ) || charCode == 47)
    {
        return false;
    }
    return true;
}

function currdate(startdate,enddate)
{
    var today = new Date();
    var dd = today.getDate();
    var mm = today.getMonth()+1; //January is 0!

    var yyyy = today.getFullYear();
    if(dd<10){
        dd='0'+dd;
    }
    if(mm<10){
        mm='0'+mm;
    }
	today = yyyy+'-'+mm+'-'+dd;
	
	startdate = startdate.split("-").reverse().join("-");
	enddate = enddate.split("-").reverse().join("-");
	
    if (startdate <= today && enddate <= today)
    {
        return true;
    }
    else
    {
        alert('Date cannot be greater than current date.');
        return false;
    }
    return true;
}

function checkSearch(sDate,eDate)
{
	sDate.value = (sDate.value != "DD-MM-YYYY" ? sDate.value : '');
	eDate.value = (eDate.value != "DD-MM-YYYY" ? eDate.value : '');
	if(sDate.value != "" )
	{
		if (isDate(sDate.value) == false)
		{
			sDate.focus();
			sDate.select();
			return false;
		}
		if(eDate.value == "")
		{
			alert("To date should not be empty.");
			return false;
		}
	}
	if(eDate.value != "")
	{
		if (isDate(eDate.value) == false)
		{
			eDate.focus();
			eDate.select();
			return false;
		}
		if(sDate.value == "")
		{
			alert("From date should not be empty.");
			return false;
		}
	}
	if (comparisionCareerto("01-01-1947", sDate.value) == false)
	{
                        alert("Statr date must be after or equal to 01-01-1947.");
		sDate.focus();
		sDate.select();
		return false;
	}
	if (comparision(sDate.value, eDate.value) == false)
	{
		sDate.focus();
		sDate.select();
		return false;
	}
	if(currdate(sDate.value, eDate.value) == false)
	{
		return false;
	}
	return true;
}

function checkmobile(s)
{
for (var i = 0; i < s.length; i++)
{
    var c = s.charAt(i);
    if(!((c >= "0") && (c <= "9") || (c == "+")  ))
        return false;
}
if(!(s.length >= 10 && s.length <= 13))
{
 return false;
}
return true;
} 

function alpha(field)
{
    var re = /^[a-zA-Z'. ]+$/i;
    if (!field.value.match(re))
    {
        alert("Special characters and numeric values are not allowed, please check it.");
        field.focus();
        return false;
    }
    return true;
}

function alphaWithApostr(field)
{
    var re = /^[a-zA-Z ']+$/;
    if (!field.match(re))
    {
        return false;
    }
    return true;
}

function isValidPassword(val)
{
    if ( (val.length <= 5))
    {
        alert('Strong passwords must be at min 5 characters to max 15 characters long.');
        return false;
    }
    if((val.length > 15) )
    {
        alert('Strong passwords must be at min 5 characters to max 15 characters long.');
        return false;
    }
    if (!(val.match(/\d/)))
    {
        alert('Strong passwords must include at least one number.');
        return false;
    }
    if (!(val.match(/^[a-zA-Z]+/)))
    {
        alert('Strong passwords must start with at least one letter.');
        return false;
    }
    if (!(val.match(/[@#!%]+/)))
    {
        alert('Strong passwords must include at least one special character - #,@,%,!');
        return false;
    }
    return true;
}

function comparisionWA(value1, value2)
{
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var startdate = new Date(year1-0,month1-1,day1-0);
        var enddate = new Date(year2-0,month2-1,day2-0);

        if (startdate <= enddate)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    return true;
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

(function() {
  ('head').append('<meta name="theme-color" content="#154063" />');
});

function isDateResult(date)
{
    var matches = /^(\d{2})[\/](\d{2})[\/](\d{4})$/.exec(date);
    if (matches == null)
    {
        alert("Please check date format, it should be DD/MM/YYYY.");
        return false;
    }
    var d = matches[1];
    var m = matches[2] - 1;
    var y = matches[3];
    var composedDate = new Date(y, m, d);
    if(composedDate.getDate() == d && composedDate.getMonth() == m && composedDate.getFullYear() == y)
    {
        return true;
    }
    else
    {
        alert("Please enter valid date.");
        return false;
    }
}

function comparisionCareerfrom(value1, value2)
{
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var startdate = new Date(year1-0,month1-1,day1-0);
        var enddate = new Date(year2-0,month2-1,day2-0);

        if (startdate < enddate)
        {
            return true;
        }
        else
        {            
            return false;
        }
    }
    return true;
}

function comparisionCareerto(value1, value2)
{
    if(value1 != "" && value2 != "")
    {
        var firstIndex1 = value1.indexOf ("-");
        var lastIndex1 = value1.lastIndexOf ("-");
        day1 = value1.substring (0, firstIndex1);
        month1 = value1.substring (firstIndex1+1, lastIndex1);
        year1 = value1.substring (lastIndex1+1, value1.length);

        var firstIndex2 = value2.indexOf ("-");
        var lastIndex2 = value2.lastIndexOf ("-");
        day2 = value2.substring (0, firstIndex2);
        month2 = value2.substring (firstIndex2+1, lastIndex2);
        year2 = value2.substring (lastIndex2+1, value2.length)

        var startdate = new Date(year1-0,month1-1,day1-0);
        var enddate = new Date(year2-0,month2-1,day2-0);

        if (startdate <= enddate)
        {
            return true;
        }
        else
        {            
            return false;
        }
    }
    return true;
}